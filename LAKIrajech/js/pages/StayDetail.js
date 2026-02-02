// ==========================================
// STAY DETAIL PAGE
// ==========================================

export class StayDetailPage {
    constructor(authManager, params) {
        this.authManager = authManager;
        this.stayId = params.id;
        this.stay = null;
    }

    async loadStay() {
        try {
            const response = await fetch('data/stays.json');
            const stays = await response.json();
            this.stay = stays.find(s => s.id === this.stayId);
        } catch (error) {
            console.error('Error loading stay:', error);
        }
    }

    render() {
        if (!this.stay) {
            return `<div class="container section"><div class="skeleton" style="height: 400px;"></div></div>`;
        }

        const stay = this.stay;

        return `
            <div class="stay-detail-page">
                <section class="detail-hero" style="background: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('${stay.image}') center/cover;">
                    <div class="container">
                        <h1 style="color: white; margin-bottom: 0.5rem;">${stay.name}</h1>
                        <p style="color: rgba(255,255,255,0.9); font-size: 1.25rem;">📍 ${stay.location}</p>
                    </div>
                </section>

                <section class="section">
                    <div class="container">
                        <div class="detail-grid">
                            <div class="main-content">
                                <div class="card" style="margin-bottom: 2rem;">
                                    <h2>About This Property</h2>
                                    <p style="font-size: 1.125rem; line-height: 1.8;">${stay.description}</p>
                                </div>

                                <div class="card" style="margin-bottom: 2rem;">
                                    <h3>Amenities</h3>
                                    <div class="grid grid-2" style="margin-top: 1rem; gap: 0.75rem;">
                                        ${stay.amenities.map(amenity => `
                                            <div style="padding: 0.75rem; background: var(--off-white); border-radius: var(--radius-md); display: flex; align-items: center;">
                                                <span style="margin-right: 0.75rem;">✅</span>
                                                <span>${amenity}</span>
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>

                                <div class="card">
                                    <h3>Guest Reviews</h3>
                                    <div class="review-card" style="padding: 1rem; background: var(--off-white); border-radius: var(--radius-md); margin-top: 1rem;">
                                        <div class="flex-between" style="margin-bottom: 0.5rem;">
                                            <strong>Traveler Review</strong>
                                            <span style="color: var(--accent);">⭐⭐⭐⭐⭐</span>
                                        </div>
                                        <p style="margin: 0; color: var(--dark-gray);">
                                            "Wonderful stay! The hospitality was excellent and the location perfect for exploring nearby attractions."
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div class="sidebar">
                                <div class="card" style="margin-bottom: 1.5rem;">
                                    <div class="flex-between" style="margin-bottom: 1rem;">
                                        <div>
                                            <div style="font-size: 0.875rem; color: var(--gray);">Starting from</div>
                                            <div style="font-size: 2rem; font-weight: 800; color: var(--primary);">₹${stay.priceRange.split('-')[0]}</div>
                                            <div style="font-size: 0.875rem; color: var(--gray);">per night</div>
                                        </div>
                                        <div style="text-align: right;">
                                            <div style="color: var(--accent);">⭐ ${stay.rating}</div>
                                            <div style="font-size: 0.875rem; color: var(--gray);">${stay.reviews} reviews</div>
                                        </div>
                                    </div>
                                    <div style="padding: 1rem; background: var(--off-white); border-radius: var(--radius-md); margin-bottom: 1rem;">
                                        <div style="font-weight: 600; margin-bottom: 0.5rem;">Category</div>
                                        <span class="badge">${stay.category}</span>
                                    </div>
                                    ${stay.approved ? `
                                        <div style="padding: 1rem; background: rgba(19, 136, 8, 0.1); border-radius: var(--radius-md); margin-bottom: 1rem;">
                                            <div style="color: var(--india-green); font-weight: 600;">✓ Admin Approved</div>
                                            <div style="font-size: 0.875rem; color: var(--dark-gray);">Verified property</div>
                                        </div>
                                    ` : ''}
                                    <button class="btn btn-primary btn-lg" style="width: 100%;" onclick="alert('Booking feature simulated for demo')">
                                        Book Now
                                    </button>
                                </div>

                                <div class="card">
                                    <h4>Host Information</h4>
                                    <div style="margin-top: 1rem;">
                                        <div style="padding: 1rem; background: var(--off-white); border-radius: var(--radius-md);">
                                            <div style="font-weight: 600; margin-bottom: 0.5rem;">👤 ${stay.ownerName}</div>
                                            <div style="font-size: 0.875rem; color: var(--dark-gray);">Property Owner</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <style>
                .detail-hero { padding: 8rem 0 4rem; }
                .detail-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 2rem; }
                .sidebar { position: sticky; top: 100px; height: fit-content; }
                @media (max-width: 768px) {
                    .detail-grid { grid-template-columns: 1fr; }
                    .sidebar { position: static; }
                }
            </style>
        `;
    }

    async init() {
        await this.loadStay();
        const mainContent = document.getElementById('main-content');
        if (mainContent && this.stay) {
            mainContent.innerHTML = this.render();
        }
    }
}
