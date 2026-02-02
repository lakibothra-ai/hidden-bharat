// ==========================================
// ADMIN - MANAGE DESTINATIONS
// ==========================================

export class ManageDestinationsPage {
    constructor(authManager) {
        this.authManager = authManager;
        this.destinations = [];
    }

    async loadDestinations() {
        try {
            const response = await fetch('data/destinations.json');
            this.destinations = await response.json();
        } catch (error) {
            console.error('Error loading destinations:', error);
        }
    }

    render() {
        return `
            <div class="admin-manage-page">
                <section class="admin-header bg-secondary">
                    <div class="container">
                        <div class="flex-between">
                            <div>
                                <h1 style="color: white; margin-bottom: 0.5rem;">Manage Destinations</h1>
                                <p style="color: rgba(255,255,255,0.9);">Add, edit, or delete destination listings</p>
                            </div>
                            <button class="btn btn-primary" onclick="alert('Add Destination functionality (CRUD demo)')">
                                ➕ Add Destination
                            </button>
                        </div>
                    </div>
                </section>

                <section class="section-sm">
                    <div class="container">
                        <div class="card">
                            <div id="destinations-table"></div>
                        </div>
                    </div>
                </section>
            </div>

            <style>
                .admin-header {
                    padding: 2rem 0;
                }
                .data-table {
                    width: 100%;
                    border-collapse: collapse;
                }
                .data-table th {
                    background: var(--off-white);
                    padding: 1rem;
                    text-align: left;
                    font-weight: 600;
                    border-bottom: 2px solid var(--light-gray);
                }
                .data-table td {
                    padding: 1rem;
                    border-bottom: 1px solid var(--light-gray);
                }
                .action-btns {
                    display: flex;
                    gap: 0.5rem;
                }
            </style>
        `;
    }

    renderTable() {
        return `
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>State</th>
                        <th>Category</th>
                        <th>Crowd Level</th>
                        <th>Rating</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${this.destinations.map(dest => `
                        <tr>
                            <td><strong>${dest.name}</strong></td>
                            <td>${dest.state}</td>
                            <td><span class="badge">${dest.category}</span></td>
                            <td><span class="badge badge-success">${dest.crowdLevel}</span></td>
                            <td>⭐ ${dest.rating} (${dest.reviews})</td>
                            <td>
                                <div class="action-btns">
                                    <button class="btn btn-sm btn-outline" onclick="alert('Edit: ${dest.name}')">✏️ Edit</button>
                                    <button class="btn btn-sm btn-ghost" style="color: #EF4444;" onclick="alert('Delete: ${dest.name}')">🗑️</button>
                                </div>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    async init() {
        await this.loadDestinations();
        const tableContainer = document.getElementById('destinations-table');
        if (tableContainer) {
            tableContainer.innerHTML = this.renderTable();
        }
    }
}
