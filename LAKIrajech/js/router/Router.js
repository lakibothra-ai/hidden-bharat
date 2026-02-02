// ==========================================
// ROUTER - Client-Side Routing
// ==========================================

import { HomePage } from '../pages/Home.js';
import { LoginPage } from '../pages/Login.js';
import { DestinationsPage } from '../pages/Destinations.js';
import { DestinationDetailPage } from '../pages/DestinationDetail.js';
import { FestivalsPage } from '../pages/Festivals.js';
import { FestivalDetailPage } from '../pages/FestivalDetail.js';
import { ItineraryPlannerPage } from '../pages/ItineraryPlanner.js';
import { StaysPage } from '../pages/Stays.js';
import { StayDetailPage } from '../pages/StayDetail.js';
import { AboutPage } from '../pages/About.js';
import { AdminDashboardPage } from '../pages/admin/Dashboard.js';
import { ManageDestinationsPage } from '../pages/admin/ManageDestinations.js';
import { ManageFestivalsPage } from '../pages/admin/ManageFestivals.js';
import { ManageStaysPage } from '../pages/admin/ManageStays.js';
import { ManageUsersPage } from '../pages/admin/ManageUsers.js';
import { ApprovalsPage } from '../pages/admin/Approvals.js';
import { OwnerDashboardPage } from '../pages/owner/OwnerDashboard.js';

export class Router {
    constructor(authManager) {
        this.authManager = authManager;
        this.routes = this.defineRoutes();
        this.currentPage = null;
    }

    defineRoutes() {
        return {
            '/': { component: HomePage, requiresAuth: false },
            '/login': { component: LoginPage, requiresAuth: false },
            '/destinations': { component: DestinationsPage, requiresAuth: false },
            '/destination/:id': { component: DestinationDetailPage, requiresAuth: false },
            '/festivals': { component: FestivalsPage, requiresAuth: false },
            '/festival/:id': { component: FestivalDetailPage, requiresAuth: false },
            '/itinerary-planner': { component: ItineraryPlannerPage, requiresAuth: false },
            '/stays': { component: StaysPage, requiresAuth: false },
            '/stay/:id': { component: StayDetailPage, requiresAuth: false },
            '/about': { component: AboutPage, requiresAuth: false },

            // Admin routes
            '/admin/dashboard': { component: AdminDashboardPage, requiresAuth: true, requiresRole: 'admin' },
            '/admin/destinations': { component: ManageDestinationsPage, requiresAuth: true, requiresRole: 'admin' },
            '/admin/festivals': { component: ManageFestivalsPage, requiresAuth: true, requiresRole: 'admin' },
            '/admin/stays': { component: ManageStaysPage, requiresAuth: true, requiresRole: 'admin' },
            '/admin/users': { component: ManageUsersPage, requiresAuth: true, requiresRole: 'admin' },
            '/admin/approvals': { component: ApprovalsPage, requiresAuth: true, requiresRole: 'admin' },

            // Owner routes
            '/owner/dashboard': { component: OwnerDashboardPage, requiresAuth: true, requiresRole: 'owner' }
        };
    }

    init() {
        window.addEventListener('hashchange', () => this.handleRoute());
        window.addEventListener('load', () => this.handleRoute());
    }

    navigate(path) {
        window.location.hash = path;
    }

    handleRoute() {
        const hash = window.location.hash.slice(1) || '/';
        const { route, params } = this.matchRoute(hash);

        if (!route) {
            this.render404();
            return;
        }

        // Check authentication
        if (route.requiresAuth && !this.authManager.isAuthenticated()) {
            this.navigate('#/login');
            return;
        }

        // Check role
        if (route.requiresRole && !this.authManager.hasRole(route.requiresRole)) {
            this.navigate('#/');
            this.showToast('Access denied', 'error');
            return;
        }

        this.renderPage(route.component, params);
    }

    matchRoute(path) {
        // Try exact match first
        if (this.routes[path]) {
            return { route: this.routes[path], params: {} };
        }

        // Try pattern matching for dynamic routes
        for (const [pattern, route] of Object.entries(this.routes)) {
            const regex = new RegExp('^' + pattern.replace(/:[^/]+/g, '([^/]+)') + '$');
            const match = path.match(regex);

            if (match) {
                const paramNames = pattern.match(/:[^/]+/g) || [];
                const params = {};

                paramNames.forEach((name, index) => {
                    params[name.slice(1)] = match[index + 1];
                });

                return { route, params };
            }
        }

        return { route: null, params: {} };
    }

    renderPage(PageComponent, params) {
        const mainContent = document.getElementById('main-content');

        if (!mainContent) return;

        // Fade out
        mainContent.style.opacity = '0';

        setTimeout(() => {
            const page = new PageComponent(this.authManager, params);
            mainContent.innerHTML = page.render();

            // Initialize page-specific logic
            if (page.init) {
                page.init();
            }

            // Scroll to top
            window.scrollTo(0, 0);

            // Fade in
            mainContent.style.transition = 'opacity 0.3s';
            mainContent.style.opacity = '1';
        }, 150);
    }

    render404() {
        const mainContent = document.getElementById('main-content');
        mainContent.innerHTML = `
            <div class="container section text-center">
                <h1>404</h1>
                <p>Page not found</p>
                <a href="#/" class="btn btn-primary">Go Home</a>
            </div>
        `;
    }

    showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `<p>${message}</p>`;

        container.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    }
}
