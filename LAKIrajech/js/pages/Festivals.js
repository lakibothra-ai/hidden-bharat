// ==========================================
// FESTIVALS PAGE
// ==========================================

export class FestivalsPage {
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
            this.festivals = [];
        }
    }

    render() {
        return `
            <div class="festivals-page">
                <section class="page-header bg-secondary">
                    <div class="container text-center">
                        <h1 class="fade-in-down" style="color: white;">Festival Intelligence</h1>
                        <p class="fade-in-up" style="color: rgba(255,255,255,0.9); font-size: 1.25rem;">
                            Plan your journey around India's vibrant cultural celebrations
                        </p>
                    </div>
                </section>

                <section class="section">
                    <div class="container">
                        <div id="festivals-grid" class="grid grid-3">
                            ${this.renderFestivalCards()}
                        </div>
                    </div>
                </section>
            </div>

            <style>
                .festival-card {
                    text-decoration: none;
                    color: inherit;
                    display: block;
                }
            </style>
        `;
    }

    renderFestivalCards() {
        return this.festivals.map(festival => `
            <a href="#/festival/${festival.id}" class="festival-card card hover-lift">
                <img src="${festival.image}" alt="${festival.name}" class="card-img-top">
                <div>
                    <div class="flex-between" style="margin-bottom: 0.5rem;">
                        <h3 style="margin: 0;">${festival.name}</h3>
                        ${festival.requiresTickets ? `<span class="badge badge-warning">🎫 Tickets</span>` : ''}
                    </div>
                    <p style="color: var(--dark-gray); font-size: 0.875rem; margin-bottom: 0.75rem;">
                        📅 ${festival.month} • ${festival.state}
                    </p>
                    <p style="margin-bottom: 1rem;">${festival.description.substring(0, 120)}...</p>
                    <div class="flex-between">
                        <div>
                            <span style="color: var(--accent);">⭐ ${festival.rating}</span>
                            <span style="color: var(--gray); font-size: 0.875rem;"> (${festival.reviews})</span>
                        </div>
                        <span class="badge">${festival.category}</span>
                    </div>
                </div>
            </a>
        `).join('');
    }

    async init() {
        await this.loadFestivals();
        const grid = document.getElementById('festivals-grid');
        if (grid) {
            grid.innerHTML = this.renderFestivalCards();
        }
    }
}
