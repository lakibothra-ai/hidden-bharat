// ==========================================
// MAIN APPLICATION ENTRY POINT
// ==========================================

import { AuthManager } from './auth/AuthManager.js';
import { Router } from './router/Router.js';
import { renderNavbar } from './components/Navbar.js';
import { renderFooter } from './components/Footer.js';
import { initScrollAnimations } from './utils/animations.js';

class App {
    constructor() {
        this.authManager = new AuthManager();
        this.router = new Router(this.authManager);
        this.init();
    }

    init() {
        // Render persistent UI components
        this.renderUI();
        
        // Initialize router
        this.router.init();
        
        // Initialize scroll animations
        initScrollAnimations();
        
        // Handle auth state changes
        this.authManager.onAuthChange(() => {
            this.renderUI();
            this.router.navigate(window.location.hash || '#/');
        });
    }

    renderUI() {
        const navbarContainer = document.getElementById('navbar');
        const footerContainer = document.getElementById('footer');
        
        if (navbarContainer) {
            navbarContainer.innerHTML = renderNavbar(this.authManager);
        }
        
        if (footerContainer) {
            footerContainer.innerHTML = renderFooter();
        }
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new App();
});
