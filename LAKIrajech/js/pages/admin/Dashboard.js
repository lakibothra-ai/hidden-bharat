// ==========================================
// ADMIN DASHBOARD
// ==========================================

export class AdminDashboardPage {
    constructor(authManager) {
        this.authManager = authManager;
    }

    render() {
        return `
            <div class="admin-dashboard-page">
                <section class="admin-header bg-secondary">
                    <div class="container">
                        <h1 style="color: white; margin-bottom: 0.5rem;">Admin Dashboard</h1>
                        <p style="color: rgba(255,255,255,0.9);">System Overview & Management</p>
                    </div>
                </section>

                <section class="section-sm">
                    <div class="container">
                        ${this.renderAnalytics()}
                        ${this.renderQuickActions()}
                        ${this.renderRecentActivity()}
                    </div>
                </section>
            </div>

            <style>
                .admin-header {
                    padding: 2rem 0;
                }
                .analytics-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 1.5rem;
                    margin-bottom: 2rem;
                }
                .stat-card {
                    padding: 1.5rem;
                    border-radius: var(--radius-xl);
                    color: white;
                    position: relative;
                    overflow: hidden;
                }
                .stat-icon {
                    font-size: 3rem;
                    opacity: 0.2;
                    position: absolute;
                    right: 1rem;
                    top: 50%;
                    transform: translateY(-50%);
                }
            </style>
        `;
    }

    renderAnalytics() {
        return `
            <div class="analytics-grid">
                <div class="stat-card" style="background: var(--gradient-primary);">
                    <div class="stat-icon">👥</div>
                    <div style="position: relative; z-index: 2;">
                        <div style="font-size: 0.875rem; margin-bottom: 0.5rem; opacity: 0.9;">Total Users</div>
                        <div style="font-size: 2.5rem; font-weight: 800; margin-bottom: 0.25rem;">1,247</div>
                        <div style="font-size: 0.875rem; opacity: 0.8;">+12% this month</div>
                    </div>
                </div>

                <div class="stat-card" style="background: var(--gradient-secondary);">
                    <div class="stat-icon">🗺️</div>
                    <div style="position: relative; z-index: 2;">
                        <div style="font-size: 0.875rem; margin-bottom: 0.5rem; opacity: 0.9;">Destinations</div>
                        <div style="font-size: 2.5rem; font-weight: 800; margin-bottom: 0.25rem;">30</div>
                        <div style="font-size: 0.875rem; opacity: 0.8;">15 verified</div>
                    </div>
                </div>

                <div class="stat-card" style="background: linear-gradient(135deg, #10B981 0%, #059669 100%);">
                    <div class="stat-icon">🎭</div>
                    <div style="position: relative; z-index: 2;">
                        <div style="font-size: 0.875rem; margin-bottom: 0.5rem; opacity: 0.9;">Festivals</div>
                        <div style="font-size: 2.5rem; font-weight: 800; margin-bottom: 0.25rem;">15</div>
                        <div style="font-size: 0.875rem; opacity: 0.8;">All active</div>
                    </div>
                </div>

                <div class="stat-card" style="background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);">
                    <div class="stat-icon">🏠</div>
                    <div style="position: relative; z-index: 2;">
                        <div style="font-size: 0.875rem; margin-bottom: 0.5rem; opacity: 0.9;">Stays Approved</div>
                        <div style="font-size: 2.5rem; font-weight: 800; margin-bottom: 0.25rem;">15</div>
                        <div style="font-size: 0.875rem; opacity: 0.8;">3 pending</div>
                    </div>
                </div>
            </div>
        `;
    }

    renderQuickActions() {
        return `
            <div class="card" style="margin-bottom: 2rem;">
                <h3 style="margin-bottom: 1.5rem;">Quick Actions</h3>
                <div class="grid grid-3" style="gap: 1rem;">
                    <a href="#/admin/destinations" class="btn btn-primary" style="width: 100%;">
                        Manage Destinations
                    </a>
                    <a href="#/admin/festivals" class="btn btn-primary" style="width: 100%;">
                        Manage Festivals
                    </a>
                    <a href="#/admin/stays" class="btn btn-primary" style="width: 100%;">
                        Manage Stays
                    </a>
                    <a href="#/admin/users" class="btn btn-secondary" style="width: 100%;">
                        Manage Users
                    </a>
                    <a href="#/admin/approvals" class="btn btn-secondary" style="width: 100%;">
                        Pending Approvals
                    </a>
                    <a href="#/" class="btn btn-outline" style="width: 100%;">
                        View Public Site
                    </a>
                </div>
            </div>
        `;
    }

    renderRecentActivity() {
        const activities = [
            { action: 'New user registered', user: 'Priya Sharma', time: '2 hours ago', type: 'user' },
            { action: 'Stay listing approved', user: 'Mountain View Homestay', time: '5 hours ago', type: 'approval' },
            { action: 'Festival updated', user: 'Ziro Music Festival', time: '1 day ago', type: 'update' },
            { action: 'New destination added', user: 'Gurez Valley', time: '2 days ago', type: 'add' }
        ];

        const icons = {
            user: '👤',
            approval: '✅',
            update: '✏️',
            add: '➕'
        };

        return `
            <div class="card">
                <h3 style="margin-bottom: 1.5rem;">Recent Activity</h3>
                <div>
                    ${activities.map(activity => `
                        <div class="activity-item" style="padding: 1rem; border-bottom: 1px solid var(--light-gray); display: flex; gap: 1rem; align-items: center;">
                            <div style="font-size: 2rem;">${icons[activity.type]}</div>
                            <div style="flex: 1;">
                                <div style="font-weight: 600; margin-bottom: 0.25rem;">${activity.action}</div>
                                <div style="font-size: 0.875rem; color: var(--dark-gray);">${activity.user}</div>
                            </div>
                            <div style="font-size: 0.875rem; color: var(--gray);">${activity.time}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    init() {
        // No dynamic initialization needed
    }
}
