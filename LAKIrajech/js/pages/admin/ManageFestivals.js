// ==========================================
// ADMIN - MANAGE FESTIVALS
// ==========================================

export class ManageFestivalsPage {
    constructor(authManager) {
        this.authManager = authManager;
        this.festivals = [];
    }

    async loadFestivals() {
        try {
            const response = await fetch('data/festivals.json');
            this.festivals = await response.json();
        } catch (error) {
            console.error('Error loading festivals:', error);
        }
    }

    render() {
        return `
            <div class="admin-manage-page">
                <section class="admin-header bg-secondary">
                    <div class="container">
                        <div class="flex-between">
                            <div>
                                <h1 style="color: white; margin-bottom: 0.5rem;">Manage Festivals</h1>
                                <p style="color: rgba(255,255,255,0.9);">Add, edit, or delete festival listings</p>
                            </div>
                            <button class="btn btn-primary" onclick="alert('Add Festival functionality (CRUD demo)')">
                                ➕ Add Festival
                            </button>
                        </div>
                    </div>
                </section>

                <section class="section-sm">
                    <div class="container">
                        <div class="card">
                            <div id="festivals-table"></div>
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
                        <th>Name</th>
                        <th>Month</th>
                        <th>State</th>
                        <th>Category</th>
                        <th>Tickets Required</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${this.festivals.map(fest => `
                        <tr>
                            <td><strong>${fest.name}</strong></td>
                            <td>${fest.month}</td>
                            <td>${fest.state}</td>
                            <td><span class="badge">${fest.category}</span></td>
                            <td>${fest.requiresTickets ? '<span class="badge badge-warning">Yes</span>' : '<span class="badge badge-secondary">No</span>'}</td>
                            <td>
                                <div class="action-btns">
                                    <button class="btn btn-sm btn-outline" onclick="alert('Edit: ${fest.name}')">✏️ Edit</button>
                                    <button class="btn btn-sm btn-ghost" style="color: #EF4444;" onclick="alert('Delete: ${fest.name}')">🗑️</button>
                                </div>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    async init() {
        await this.loadFestivals();
        const tableContainer = document.getElementById('festivals-table');
        if (tableContainer) {
            tableContainer.innerHTML = this.renderTable();
        }
    }
}
