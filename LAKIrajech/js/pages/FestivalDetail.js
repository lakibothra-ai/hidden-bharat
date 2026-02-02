// ==========================================
// FESTIVAL DETAIL PAGE
// ==========================================

export class FestivalDetailPage {
    constructor(authManager, params) {
        this.authManager = authManager;
        this.festivalId = params.id;
        this.festival = null;
    }

    async loadFestival() {
        try {
            const response = await fetch('data/festivals.json');
            const festivals = await response.json();
            this.festival = festivals.find(f => f.id === this.festivalId);
        } catch (error) {
            console.error('Error loading festival:', error);
        }
    }

    render() {
        if (!this.festival) {
            return `<div class="container section"><div class="skeleton" style="height: 400px;"></div></div>`;
        }

        const fest = this.festival;

        return `
            <div class="festival-detail-page">
                <section class="detail-hero" style="background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('${fest.image}') center/cover;">
                    <div class="container">
                        <h1 style="color: white; font-size: 3.5rem; margin-bottom: 0.5rem;">${fest.name}</h1>
                        <p style="color: rgba(255,255,255,0.9); font-size: 1.25rem;">
                            📅 ${fest.month} • 📍 ${fest.state}
                        </p>
                    </div>
                </section>

                <section class="section">
                    <div class="container">
                        <div class="detail-grid">
                            <div class="main-content">
                                <div class="card" style="background: var(--gradient-secondary); color: white; margin-bottom: 2rem;">
                                    <h2 style="color: white;">Cultural Significance</h2>
                                    <p style="font-size: 1.125rem; line-height: 1.8; color: rgba(255,255,255,0.95);">
                                        ${fest.significance}
                                    </p>
                                </div>

                                <div class="card" style="margin-bottom: 2rem;">
                                    <h2>About This Festival</h2>
                                    <p style="font-size: 1.125rem; line-height: 1.8;">${fest.description}</p>
                                </div>

                                <div class="card" style="margin-bottom: 2rem;">
                                    <h3>Highlights</h3>
                                    <div class="grid grid-2" style="margin-top: 1rem;">
                                        ${fest.highlights.map(h => `
                                            <div style="padding: 1rem; background: var(--off-white); border-radius: var(--radius-md);">
                                                ✨ ${h}
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>

                                <div class="card">
                                    <h3>Best Places to Experience</h3>
                                    <ul style="list-style: none; padding: 0; margin-top: 1rem;">
                                        ${fest.bestPlaces.map(place => `
                                            <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--light-gray);">
                                                📍 ${place}
                                            </li>
                                        `).join('')}
                                    </ul>
                                </div>
                            </div>

                            <div class="sidebar">
                                <div class="card" style="margin-bottom: 1.5rem;">
                                    <h3>Festival Info</h3>
                                    <div style="margin-top: 1rem;">
                                        <div style="padding: 0.75rem 0; border-bottom: 1px solid var(--light-gray);">
                                            <strong>Duration:</strong><br>
                                            <span style="color: var(--dark-gray);">${fest.duration}</span>
                                        </div>
                                        <div style="padding: 0.75rem 0; border-bottom: 1px solid var(--light-gray);">
                                            <strong>Category:</strong><br>
                                            <span class="badge">${fest.category}</span>
                                        </div>
                                        ${fest.requiresTickets ? `
                                            <div style="padding: 0.75rem 0; border-bottom: 1px solid var(--light-gray);">
                                                <strong>Tickets:</strong><br>
                                                <span style="color: var(--primary); font-weight: 600;">₹${fest.ticketPrice}</span>
                                            </div>
                                        ` : ''}
                                        <div style="padding: 0.75rem 0;">
                                            <strong>Rating:</strong><br>
                                            <span style="color: var(--accent);">⭐ ${fest.rating}/5</span>
                                            <span style="color: var(--gray); font-size: 0.875rem;"> (${fest.reviews})</span>
                                        </div>
                                    </div>
                                </div>

                                ${fest.requiresTickets ? `
                                    <div class="card card-gradient">
                                        <h3 style="color: white;">Book Your Experience</h3>
                                        <p style="color: rgba(255,255,255,0.9); margin: 1rem 0;">
                                            Secure your spot at ${fest.name}
                                        </p>
                                        <button class="btn btn-lg" style="width: 100%; background: white; color: var(--primary);" onclick="alert('Booking feature simulated for demo purposes')">
                                            🎫 Book Tickets
                                        </button>
                                    </div>
                                ` : ''}
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <style>
                .detail-hero {
                    padding: 8rem 0 4rem;
                }
                .detail-grid {
                    display: grid;
                    grid-template-columns: 2fr 1fr;
                    gap: 2rem;
                }
                .sidebar {
                    position: sticky;
                    top: 100px;
                    height: fit-content;
                }
                @media (max-width: 768px) {
                    .detail-grid { grid-template-columns: 1fr; }
                    .sidebar { position: static; }
                }
            </style>
        `;
    }

    async init() {
        await this.loadFestival();
        const mainContent = document.getElementById('main-content');
        if (mainContent && this.festival) {
            mainContent.innerHTML = this.render();
        }
    }
}
