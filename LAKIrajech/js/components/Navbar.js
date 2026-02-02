// ==========================================
// NAVBAR COMPONENT
// ==========================================

export function renderNavbar(authManager) {
    const user = authManager.getCurrentUser();
    const isAuthenticated = authManager.isAuthenticated();
    const isAdmin = authManager.isAdmin();
    const isOwner = authManager.isOwner();

    const authLinks = isAuthenticated ? `
        <div class="navbar-user">
            <span class="user-name">Welcome, ${user.name}</span>
            <button class="btn btn-sm btn-outline" onclick="handleLogout()">Logout</button>
        </div>
    ` : `
        <a href="#/login" class="btn btn-sm btn-primary">Login</a>
    `;

    const adminLinks = isAdmin ? `
        <a href="#/admin/dashboard" class="nav-link-btn" style="background: linear-gradient(135deg, #FF6B35, #F7931E); color: white;">Admin Panel</a>
    ` : '';

    const ownerLinks = isOwner ? `
        <a href="#/owner/dashboard" class="nav-link-btn" style="background: linear-gradient(135deg, #138808, #2D6A4F); color: white;">My Dashboard</a>
    ` : '';

    return `
        <div class="navbar-container">
            <div class="container">
                <div class="navbar-content" style="display: flex; align-items: center; justify-content: space-between; padding: 1rem 0;">
                    <div class="navbar-brand">
                        <a href="#/" class="brand-link" style="text-decoration: none;">
                            <h2 class="text-gradient" style="margin: 0; font-size: 1.75rem;">Hidden Bharat</h2>
                        </a>
                    </div>

                    <button class="mobile-menu-toggle" onclick="toggleMobileMenu()" style="display: none; background: none; border: none; cursor: pointer;">
                        <span style="display: block; width: 25px; height: 3px; background: var(--primary); margin: 5px 0; border-radius: 2px;"></span>
                        <span style="display: block; width: 25px; height: 3px; background: var(--primary); margin: 5px 0; border-radius: 2px;"></span>
                        <span style="display: block; width: 25px; height: 3px; background: var(--primary); margin: 5px 0; border-radius: 2px;"></span>
                    </button>

                    <div class="navbar-menu" id="navbar-menu" style="display: flex; align-items: center; gap: 0.75rem;">
                        <a href="#/" class="nav-link-btn">Home</a>
                        <a href="#/destinations" class="nav-link-btn">Destinations</a>
                        <a href="#/festivals" class="nav-link-btn">Festivals</a>
                        <a href="#/itinerary-planner" class="nav-link-btn">Plan Trip</a>
                        <a href="#/stays" class="nav-link-btn">Places to Stay</a>
                        <a href="#/about" class="nav-link-btn">About</a>
                        ${adminLinks}
                        ${ownerLinks}
                        <div style="margin-left: 1rem; padding-left: 1rem; border-left: 2px solid var(--light-gray);">
                            ${authLinks}
                        </div>
                    </div>
                </div>
            </div>
            
            <style>
                .navbar-container {
                    background: rgba(255, 255, 255, 0.85);
                    backdrop-filter: blur(20px) saturate(1.8);
                    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
                    position: sticky;
                    top: 0;
                    z-index: 1000;
                    border-bottom: none;
                }
                
                .nav-link-btn {
                    padding: 0.5rem 1rem;
                    border-radius: var(--radius-md);
                    text-decoration: none;
                    color: var(--charcoal);
                    font-weight: 500;
                    font-size: 0.95rem;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    background: transparent;
                    position: relative;
                }
                
                .nav-link-btn:hover {
                    background: var(--gradient-primary);
                    color: white;
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
                }
                
                .nav-link-btn.active {
                    background: var(--primary);
                    color: white;
                }
                
                .navbar-user {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                }
                
                .user-name {
                    font-weight: 600;
                    color: var(--charcoal);
                    font-size: 0.9rem;
                }
                
                @media (max-width: 968px) {
                    .mobile-menu-toggle {
                        display: block !important;
                    }
                    
                    .navbar-menu {
                        display: none !important;
                        position: absolute;
                        top: 100%;
                        left: 0;
                        right: 0;
                        background: white;
                        flex-direction: column !important;
                        align-items: stretch !important;
                        padding: 1rem;
                        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
                        gap: 0.5rem !important;
                    }
                    
                    .navbar-menu.active {
                        display: flex !important;
                    }
                    
                    .nav-link-btn {
                        display: block;
                        text-align: center;
                        padding: 0.75rem 1rem;
                    }
                }
            </style>
        </div>
    `;
}

// Global functions for navbar interactions
window.toggleMobileMenu = function () {
    const menu = document.getElementById('navbar-menu');
    if (menu) {
        menu.classList.toggle('active');
    }
};

window.handleLogout = function () {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('hiddenBharatUser');
        window.location.hash = '#/';
        window.location.reload();
    }
};
