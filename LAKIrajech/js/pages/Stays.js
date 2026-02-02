// ==========================================
// STAYS PAGE
// ==========================================

export class StaysPage {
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
            this.stays = [];
        }
    }

    render() {
        return `
            <div class="stays-page">
                <section class="page-header bg-primary">
                    <div class="container text-center">
                        <h1 class="fade-in-down" style="color: white;">Places to Stay</h1>
                        <p class="fade-in-up" style="color: rgba(255,255,255,0.9); font-size: 1.25rem;">
                            Authentic homestays, eco-resorts, and budget-friendly accommodations
                        </p>
                    </div>
                </section>

                <section class="section">
                    <div class="container">
                        <div class="filter-section" style="margin-bottom: 2rem;">
                            <div class="filter-grid">
                                <div class="form-group" style="margin-bottom: 0;">
                                    <label class="form-label">Category</label>
                                    <select class="form-select" id="filter-category" onchange="window.applyStayFilters()">
                                        <option value="all">All Categories</option>
                                        <option value="Homestay">Homestay</option>
                                        <option value="Resort">Resort</option>
                                        <option value="Budget Hotel">Budget Hotel</option>
                                    </select>
                                </div>
                                <div class="form-group" style="margin-bottom: 0;">
                                    <label class="form-label">Price Range</label>
                                    <select class="form-select" id="filter-price" onchange="window.applyStayFilters()">
                                        <option value="all">Any Budget</option>
                                        <option value="low">Under ₹2,000</option>
                                        <option value="medium">₹2,000 - ₹4,000</option>
                                        <option value="high">Above ₹4,000</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div id="stays-grid" class="grid grid-3">
                            ${this.renderStayCards()}
                        </div>
                    </div>
                </section>
            </div>

            <style>
                .filter-section {
                    background: white;
                    padding: 1.5rem;
                    border-radius: var(--radius-xl);
                    box-shadow: var(--shadow-md);
                }
                .filter-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 1rem;
                }
            </style>
        `;
    }

    renderStayCards() {
        return this.stays.filter(s => s.approved).map(stay => `
            <a href="#/stay/${stay.id}" class="card hover-lift" style="text-decoration: none; color: inherit;">
                <img src="${stay.image}" alt="${stay.name}" class="card-img-top">
                <div>
                    <div class="flex-between" style="margin-bottom: 0.5rem;">
                        <h3 style="margin: 0; font-size: 1.25rem;">${stay.name}</h3>
                        <span class="badge badge-success">✓ Approved</span>
                    </div>
                    <p style="color: var(--dark-gray); font-size: 0.875rem; margin-bottom: 0.75rem;">
                        📍 ${stay.location}
                    </p>
                    <p style="margin-bottom: 1rem;">${stay.description.substring(0, 100)}...</p>
                    <div class="flex-between">
                        <div>
                            <span style="color: var(--accent);">⭐ ${stay.rating}</span>
                            <span style="color: var(--gray); font-size: 0.875rem;"> (${stay.reviews})</span>
                        </div>
                        <div style="text-align: right;">
                            <div style="font-size: 0.75rem; color: var(--gray);">Per Night</div>
                            <div style="font-weight: 700; color: var(--primary);">₹${stay.priceRange.split('-')[0]}</div>
                        </div>
                    </div>
                </div>
            </a>
        `).join('');
    }

    async init() {
        await this.loadStays();
        const grid = document.getElementById('stays-grid');
        if (grid) {
            grid.innerHTML = this.renderStayCards();
        }

        window.applyStayFilters = () => {
            const category = document.getElementById('filter-category').value;
            const price = document.getElementById('filter-price').value;

            let filtered = this.stays.filter(s => s.approved);

            if (category !== 'all') {
                filtered = filtered.filter(s => s.category === category);
            }

            if (price !== 'all') {
                filtered = filtered.filter(s => {
                    const maxPrice = parseInt(s.priceRange.split('-')[1]);
                    if (price === 'low') return maxPrice < 2000;
                    if (price === 'medium') return maxPrice >= 2000 && maxPrice <= 4000;
                    if (price === 'high') return maxPrice > 4000;
                    return true;
                });
            }

            const grid = document.getElementById('stays-grid');
            if (grid) {
                grid.innerHTML = filtered.map(stay => `
                    <a href="#/stay/${stay.id}" class="card hover-lift" style="text-decoration: none; color: inherit;">
                        <img src="${stay.image}" alt="${stay.name}" class="card-img-top">
                        <div>
                            <div class="flex-between" style="margin-bottom: 0.5rem;">
                                <h3 style="margin: 0; font-size: 1.25rem;">${stay.name}</h3>
                                <span class="badge badge-success">✓ Approved</span>
                            </div>
                            <p style="color: var(--dark-gray); font-size: 0.875rem; margin-bottom: 0.75rem;">
                                📍 ${stay.location}
                            </p>
                            <p style="margin-bottom: 1rem;">${stay.description.substring(0, 100)}...</p>
                            <div class="flex-between">
                                <div>
                                    <span style="color: var(--accent);">⭐ ${stay.rating}</span>
                                    <span style="color: var(--gray); font-size: 0.875rem;"> (${stay.reviews})</span>
                                </div>
                                <div style="text-align: right;">
                                    <div style="font-size: 0.75rem; color: var(--gray);">Per Night</div>
                                    <div style="font-weight: 700; color: var(--primary);">₹${stay.priceRange.split('-')[0]}</div>
                                </div>
                            </div>
                        </div>
                    </a>
                `).join('');
            }
        };
    }
}
