// ==========================================
// ADMIN - MANAGE STAYS
// ==========================================

export class ManageStaysPage {
    constructor(authManager) {
        this.authManager = authManager;
        this.stays = [];
    }

    async loadStays() {
        try {
            const response = await fetch('data/stays.json');
            this.stays = await response.json();
        } catch (error) {
            console.error('Error loading stays:', error);
        }
    }

    render() {
        return `
            <div class="admin-manage-page">
                <section class="admin-header bg-secondary">
                    <div class="container">
                        <div class="flex-between">
                            <div>
                                <h1 style="color: white; margin-bottom: 0.5rem;">Manage Stays</h1>
                                <p style="color: rgba(255,255,255,0.9);">Approve and manage accommodation listings</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="section-sm">
                    <div class="container">
                        <div class="card">
                            <div id="stays-table"></div>
                        </div>
                    </div>
                </section>
            </div>
        `;
    }

    renderTable() {
        return `
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Property Name</th>
                        <th>Category</th>
                        <th>Location</th>
                        <th>Price Range</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${this.stays.map(stay => `
                        <tr>
                            <td><strong>${stay.name}</strong></td>
                            <td><span class="badge">${stay.category}</span></td>
                            <td>${stay.location}</td>
                            <td>₹${stay.priceRange}</td>
                            <td>${stay.approved ? '<span class="badge badge-success">✓ Approved</span>' : '<span class="badge badge-warning">Pending</span>'}</td>
                            <td>
                                <div class="action-btns">
                                    ${!stay.approved ? `<button class="btn btn-sm btn-primary" onclick="alert('Approve: ${stay.name}')">✓ Approve</button>` : ''}
                                    <button class="btn btn-sm btn-outline" onclick="alert('Edit: ${stay.name}')">✏️ Edit</button>
                                    <button class="btn btn-sm btn-ghost" style="color: #EF4444;" onclick="alert('Delete: ${stay.name}')">🗑️</button>
                                </div>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    async init() {
        await this.loadStays();
        const tableContainer = document.getElementById('stays-table');
        if (tableContainer) {
            tableContainer.innerHTML = this.renderTable();
        }
    }
}
