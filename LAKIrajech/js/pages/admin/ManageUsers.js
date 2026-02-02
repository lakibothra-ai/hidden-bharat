// ==========================================
// ADMIN - MANAGE USERS
// ==========================================

export class ManageUsersPage {
    constructor(authManager) {
        this.authManager = authManager;
    }

    render() {
        const users = [
            { id: 1, username: 'lakisha', name: 'Lakisha', email: 'lakisha@hiddenbharat.com', role: 'user', joinedDate: '2 months ago', status: 'Active' },
            { id: 2, username: 'joel', name: 'Joel', email: 'joel@hiddenbharat.com', role: 'admin', joinedDate: '6 months ago', status: 'Active' },
            { id: 3, username: 'owner1', name: 'Resort Owner', email: 'owner@hiddenbharat.com', role: 'owner', joinedDate: '1 month ago', status: 'Active' },
            { id: 4, username: 'priya123', name: 'Priya Sharma', email: 'priya@example.com', role: 'user', joinedDate: '3 weeks ago', status: 'Active' },
            { id: 5, username: 'rajesh45', name: 'Rajesh Kumar', email: 'rajesh@example.com', role: 'user', joinedDate: '1 week ago', status: 'Active' }
        ];

        return `
            <div class="admin-manage-page">
                <section class="admin-header bg-secondary">
                    <div class="container">
                        <h1 style="color: white; margin-bottom: 0.5rem;">Manage Users</h1>
                        <p style="color: rgba(255,255,255,0.9);">View and manage user accounts</p>
                    </div>
                </section>

                <section class="section-sm">
                    <div class="container">
                        <div class="card">
                            <table class="data-table">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Username</th>
                                        <th>Email</th>
                                        <th>Role</th>
                                        <th>Joined</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${users.map(user => `
                                        <tr>
                                            <td><strong>${user.name}</strong></td>
                                            <td>${user.username}</td>
                                            <td>${user.email}</td>
                                            <td><span class="badge ${user.role === 'admin' ? 'badge-warning' : user.role === 'owner' ? '' : 'badge-secondary'}">${user.role}</span></td>
                                            <td>${user.joinedDate}</td>
                                            <td><span class="badge badge-success">${user.status}</span></td>
                                            <td>
                                                <div class="action-btns">
                                                    <button class="btn btn-sm btn-outline" onclick="alert('Edit user: ${user.name}')">✏️</button>
                                                    ${user.role !== 'admin' ? `<button class="btn btn-sm btn-ghost" style="color: #EF4444;" onclick="alert('Deactivate: ${user.name}')">🚫</button>` : ''}
                                                </div>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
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
