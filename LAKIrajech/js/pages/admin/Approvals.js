// ==========================================
// ADMIN - APPROVALS PAGE
// ==========================================

export class ApprovalsPage {
    constructor(authManager) {
        this.authManager = authManager;
    }

    render() {
        const pendingApprovals = [
            { id: 1, type: 'Stay', name: 'Valley View Resort', submittedBy: 'Owner Demo', date: '2 hours ago' },
            { id: 2, type: 'Stay', name: 'Mountain Retreat', submittedBy: 'Hotel Owner', date: '1 day ago' },
            { id: 3, type: 'Owner', name: 'New Resort Owner Application', submittedBy: 'Amit Patel', date: '3 days ago' }
        ];

        return `
            <div class="admin-manage-page">
                <section class="admin-header bg-secondary">
                    <div class="container">
                        <h1 style="color: white; margin-bottom: 0.5rem;">Pending Approvals</h1>
                        <p style="color: rgba(255,255,255,0.9);">Review and approve owner applications and stay listings</p>
                    </div>
                </section>

                <section class="section-sm">
                    <div class="container">
                        <div class="card">
                            ${pendingApprovals.length > 0 ? `
                                <table class="data-table">
                                    <thead>
                                        <tr>
                                            <th>Type</th>
                                            <th>Item</th>
                                            <th>Submitted By</th>
                                            <th>Date</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${pendingApprovals.map(item => `
                                            <tr>
                                                <td><span class="badge ${item.type === 'Owner' ? 'badge-warning' : ''}">${item.type}</span></td>
                                                <td><strong>${item.name}</strong></td>
                                                <td>${item.submittedBy}</td>
                                                <td>${item.date}</td>
                                                <td>
                                                    <div class="action-btns">
                                                        <button class="btn btn-sm btn-primary" onclick="alert('Approved: ${item.name}')">✓ Approve</button>
                                                        <button class="btn btn-sm btn-ghost" style="color: #EF4444;" onclick="alert('Rejected: ${item.name}')">✗ Reject</button>
                                                    </div>
                                                </td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            ` : `
                                <div style="text-align: center; padding: 3rem;">
                                    <div style="font-size: 3rem; margin-bottom: 1rem;">✓</div>
                                    <h3>No Pending Approvals</h3>
                                    <p style="color: var(--gray);">All submissions have been reviewed</p>
                                </div>
                            `}
                        </div>
                    </div>
                </section>
            </div>
        `;
    }

    init() {
        // No dynamic initialization needed
    }
}
