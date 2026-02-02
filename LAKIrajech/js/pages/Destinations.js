// ==========================================
// DESTINATIONS LISTING PAGE
// ==========================================

export class DestinationsPage {
    constructor(authManager) {
        this.authManager = authManager;
        this.destinations = [];
        this.filters = {
            state: 'all',
            category: 'all',
            crowdLevel: 'all',
            budget: 'all'
        };
    }

    async loadDestinations() {
        try {
            const response = await fetch('data/destinations.json');
            this.destinations = await response.json();
        } catch (error) {
            console.error('Error loading destinations:', error);
            this.destinations = [];
        }
    }

    render() {
        return `
            <div class="destinations-page">
                <section class="page-header bg-primary">
                    <div class="container text-center">
                        <h1 class="fade-in-down" style="color: white;">Hidden Destinations</h1>
                        <p class="fade-in-up" style="color: rgba(255,255,255,0.9); font-size: 1.25rem;">
                            Explore India's underrated gems away from the crowds
                        </p>
                    </div>
                </section>

                <section class="section">
                    <div class="container">
                        ${this.renderFilters()}
                        <div id="destinations-grid" class="grid grid-3" style="margin-top: 2rem;">
                            ${this.renderDestinationCards()}
                        </div>
                    </div>
                </section>
            </div>

            <style>
                .page-header {
                    padding: 4rem 0 3rem;
                    margin-bottom: 0;
                }

                .filter-section {
                    background: white;
                    padding: 1.5rem;
                    border-radius: var(--radius-xl);
                    box-shadow: var(--shadow-md);
                }

                .filter-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 1rem;
                }

                .destination-card {
                    transition: all var(--transition-base);
                    text-decoration: none;
                    color: inherit;
                    display: block;
                }
            </style>
        `;
    }

    renderFilters() {
        return `
            <div class="filter-section">
                <div class="filter-grid">
                    <div class="form-group" style="margin-bottom: 0;">
                        <label class="form-label">State</label>
                        <select class="form-select" id="filter-state" onchange="window.applyDestinationFilters()">
                            <option value="all">All States</option>
                            <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                            <option value="Himachal Pradesh">Himachal Pradesh</option>
                            <option value="Karnataka">Karnataka</option>
                            <option value="Uttarakhand">Uttarakhand</option>
                            <option value="Assam">Assam</option>
                        </select>
                    </div>

                    <div class="form-group" style="margin-bottom: 0;">
                        <label class="form-label">Category</label>
                        <select class="form-select" id="filter-category" onchange="window.applyDestinationFilters()">
                            <option value="all">All Categories</option>
                            <option value="Mountains">Mountains</option>
                            <option value="Beach">Beach</option>
                            <option value="Nature">Nature</option>
                            <option value="Cultural">Cultural</option>
                            <option value="Heritage">Heritage</option>
                        </select>
                    </div>

                    <div class="form-group" style="margin-bottom: 0;">
                        <label class="form-label">Crowd Level</label>
                        <select class="form-select" id="filter-crowd" onchange="window.applyDestinationFilters()">
                            <option value="all">Any</option>
                            <option value="Very Low">Very Low</option>
                            <option value="Low">Low</option>
                            <option value="Moderate">Moderate</option>
                        </select>
                    </div>

                    <div class="form-group" style="margin-bottom: 0;">
                        <label class="form-label">Budget (₹)</label>
                        <select class="form-select" id="filter-budget" onchange="window.applyDestinationFilters()">
                            <option value="all">Any Budget</option>
                            <option value="low">Under ₹10,000</option>
                            <option value="medium">₹10,000 - ₹20,000</option>
                            <option value="high">Above ₹20,000</option>
                        </select>
                    </div>
                </div>
            </div>
        `;
    }

    renderDestinationCards() {
        const filtered = this.getFilteredDestinations();

        if (filtered.length === 0) {
            return `
                <div style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                    <p style="color: var(--gray); font-size: 1.125rem;">No destinations found. Try adjusting your filters.</p>
                </div>
            `;
        }

        return filtered.map(dest => `
            <a href="#/destination/${dest.id}" class="destination-card card hover-lift">
                <img src="${dest.image}" alt="${dest.name}" class="card-img-top">
                <div>
                    <div class="flex-between" style="align-items: flex-start; margin-bottom: 0.5rem;">
                        <h3 style="margin: 0;">${dest.name}</h3>
                        <span class="badge badge-success">${dest.crowdLevel}</span>
                    </div>
                    <p style="color: var(--dark-gray); font-size: 0.875rem; margin-bottom: 0.75rem;">
                        📍 ${dest.state} • ${dest.category}
                    </p>
                    <p style="margin-bottom: 1rem;">${dest.description.substring(0, 120)}...</p>
                    <div class="flex-between">
                        <div>
                            <span style="color: var(--accent);">⭐ ${dest.rating}</span>
                            <span style="color: var(--gray); font-size: 0.875rem;"> (${dest.reviews})</span>
                        </div>
                        <span style="font-weight: 600; color: var(--primary);">₹${dest.budgetRange}</span>
                    </div>
                </div>
            </a>
        `).join('');
    }

    getFilteredDestinations() {
        return this.destinations.filter(dest => {
            if (this.filters.state !== 'all' && dest.state !== this.filters.state) return false;
            if (this.filters.category !== 'all' && dest.category !== this.filters.category) return false;
            if (this.filters.crowdLevel !== 'all' && dest.crowdLevel !== this.filters.crowdLevel) return false;

            if (this.filters.budget !== 'all') {
                const budget = parseInt(dest.budgetRange.split('-')[1]);
                if (this.filters.budget === 'low' && budget >= 10000) return false;
                if (this.filters.budget === 'medium' && (budget < 10000 || budget > 20000)) return false;
                if (this.filters.budget === 'high' && budget <= 20000) return false;
            }

            return true;
        });
    }

    async init() {
        await this.loadDestinations();

        // Re-render destinations grid
        const grid = document.getElementById('destinations-grid');
        if (grid) {
            grid.innerHTML = this.renderDestinationCards();
        }

        // Setup filter handler
        window.applyDestinationFilters = () => {
            this.filters.state = document.getElementById('filter-state').value;
            this.filters.category = document.getElementById('filter-category').value;
            this.filters.crowdLevel = document.getElementById('filter-crowd').value;
            this.filters.budget = document.getElementById('filter-budget').value;

            const grid = document.getElementById('destinations-grid');
            if (grid) {
                grid.innerHTML = this.renderDestinationCards();
            }
        };
    }
}
