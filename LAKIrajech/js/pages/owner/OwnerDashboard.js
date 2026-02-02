// ==========================================
// OWNER DASHBOARD
// ==========================================

export class OwnerDashboardPage {
    constructor(authManager) {
        this.authManager = authManager;
    }

    render() {
        return `
            <div class="owner-dashboard-page">
                <section class="admin-header bg-primary">
                    <div class="container">
                        <h1 style="color: white; margin-bottom: 0.5rem;">Owner Dashboard</h1>
                        <p style="color: rgba(255,255,255,0.9);">Manage your property listings</p>
                    </div>
                </section>

                <section class="section-sm">
                    <div class="container">
                        ${this.renderStats()}
                        ${this.renderActions()}
                        ${this.renderListings()}
                    </div>
                </section>
            </div>

            <style>
                .admin-header {
                    padding: 2rem 0;
                }
            </style>
        `;
    }

    renderStats() {
        return `
            <div class="analytics-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;">
                <div class="card" style="background: var(--gradient-primary); color: white; text-align: center; padding: 1.5rem;">
                    <div style="font-size: 2.5rem; font-weight: 800; margin-bottom: 0.5rem;">2</div>
                    <div style="opacity: 0.9;">Active Listings</div>
                </div>
                <div class="card" style="background: var(--gradient-secondary); color: white; text-align: center; padding: 1.5rem;">
                    <div style="font-size: 2.5rem; font-weight: 800; margin-bottom: 0.5rem;">1</div>
                    <div style="opacity: 0.9;">Pending Approval</div>
                </div>
                <div class="card" style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; text-align: center; padding: 1.5rem;">
                    <div style="font-size: 2.5rem; font-weight: 800; margin-bottom: 0.5rem;">4.7</div>
                    <div style="opacity: 0.9;">Avg. Rating</div>
                </div>
            </div>
        `;
    }

    renderActions() {
        return `
            <div class="card" style="margin-bottom: 2rem;">
                <h3 style="margin-bottom: 1rem;">Quick Actions</h3>
                <div class="flex" style="gap: 1rem;">
                    <button class="btn btn-primary" onclick="alert('Add new listing - requires admin approval')">
                        ➕ Add New Listing
                    </button>
                    <button class="btn btn-outline" onclick="alert('View performance metrics')">
                        📊 View Analytics
                    </button>
                </div>
            </div>
        `;
    }

    renderListings() {
        const myListings = [
            { name: 'Mountain View Homestay', status: 'Approved', rating: 4.8, reviews: 87, bookings: 45 },
            { name: 'Valley Resort', status: 'Approved', rating: 4.6, reviews: 62, bookings: 32 },
            { name: 'New Cottage Retreat', status: 'Pending Approval', rating: null, reviews: 0, bookings: 0 }
        ];

        return `
            <div class="card">
                <h3 style="margin-bottom: 1.5rem;">Your Listings</h3>
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Property Name</th>
                            <th>Status</th>
                            <th>Rating</th>
                            <th>Total Bookings</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${myListings.map(listing => `
                            <tr>
                                <td><strong>${listing.name}</strong></td>
                                <td><span class="badge ${listing.status === 'Approved' ? 'badge-success' : 'badge-warning'}">${listing.status}</span></td>
                                <td>${listing.rating ? `⭐ ${listing.rating} (${listing.reviews})` : 'N/A'}</td>
                                <td>${listing.bookings}</td>
                                <td>
                                    <div class="action-btns">
                                        <button class="btn btn-sm btn-outline" onclick="alert('Edit: ${listing.name}')">✏️ Edit</button>
                                        <button class="btn btn-sm btn-ghost" onclick="alert('View details: ${listing.name}')">👁️ View</button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    init() {
        // No dynamic initialization needed
    }
}
