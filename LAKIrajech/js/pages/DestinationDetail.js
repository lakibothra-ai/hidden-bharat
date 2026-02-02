// ==========================================
// DESTINATION DETAIL PAGE
// ==========================================

export class DestinationDetailPage {
    constructor(authManager, params) {
        this.authManager = authManager;
        this.destinationId = params.id;
        this.destination = null;
    }

    async loadDestination() {
        try {
            const response = await fetch('data/destinations.json');
            const destinations = await response.json();
            this.destination = destinations.find(d => d.id === this.destinationId);
        } catch (error) {
            console.error('Error loading destination:', error);
        }
    }

    render() {
        if (!this.destination) {
            return `
                <div class="container section">
                    <div class="skeleton" style="height: 400px;"></div>
                </div>
            `;
        }

        const dest = this.destination;

        return `
            <div class="destination-detail-page">
                <section class="detail-hero" style="background: linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('${dest.image}') center/cover;">
                    <div class="container">
                        <div class="breadcrumb" style="margin-bottom: 2rem;">
                            <a href="#/" style="color: rgba(255,255,255,0.8);">Home</a>
                            <span style="color: rgba(255,255,255,0.5); margin: 0 0.5rem;">/</span>
                            <a href="#/destinations" style="color: rgba(255,255,255,0.8);">Destinations</a>
                            <span style="color: rgba(255,255,255,0.5); margin: 0 0.5rem;">/</span>
                            <span style="color: white;">${dest.name}</span>
                        </div>
                        <h1 style="color: white; font-size: 3.5rem; margin-bottom: 0.5rem;">${dest.name}</h1>
                        <p style="color: rgba(255,255,255,0.9); font-size: 1.25rem;">📍 ${dest.state}</p>
                    </div>
                </section>

                <section class="section">
                    <div class="container">
                        <div class="detail-grid" style="display: grid; grid-template-columns: 2fr 1fr; gap: 2rem;">
                            <div class="main-content">
                                ${this.renderWhyUnderrated()}
                                ${this.renderDescription()}
                                ${this.renderHighlights()}
                                ${this.renderActivities()}
                                ${this.renderNearbyPlaces()}
                                ${this.renderReviews()}
                            </div>

                            <div class="sidebar">
                                ${this.renderQuickInfo()}
                                ${this.renderBookingCard()}
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <style>
                .detail-hero {
                    padding: 8rem 0 4rem;
                    margin-bottom: 0;
                }

                .detail-grid {
                    grid-template-columns: 2fr 1fr;
                    gap: 2rem;
                }

                .sidebar {
                    position: sticky;
                    top: 100px;
                    height: fit-content;
                }

                @media (max-width: 768px) {
                    .detail-grid {
                        grid-template-columns: 1fr;
                    }

                    .sidebar {
                        position: static;
                    }
                }
            </style>
        `;
    }

    renderWhyUnderrated() {
        return `
            <div class="card" style="background: var(--gradient-primary); color: white; margin-bottom: 2rem;">
                <h2 style="color: white;">Why Underrated?</h2>
                <p style="font-size: 1.125rem; line-height: 1.8; color: rgba(255,255,255,0.95);">
                    ${this.destination.whyUnderrated}
                </p>
            </div>
        `;
    }

    renderDescription() {
        return `
            <div class="card" style="margin-bottom: 2rem;">
                <h2>About ${this.destination.name}</h2>
                <p style="font-size: 1.125rem; line-height: 1.8;">
                    ${this.destination.description}
                </p>
            </div>
        `;
    }

    renderHighlights() {
        return `
            <div class="card" style="margin-bottom: 2rem;">
                <h3>Top Highlights</h3>
                <div class="highlights-grid" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-top: 1rem;">
                    ${this.destination.highlights.map(h => `
                        <div class="highlight-item" style="padding: 1rem; background: var(--off-white); border-radius: var(--radius-md);">
                            <span style="font-size: 1.5rem; margin-right: 0.5rem;">✨</span>
                            <span style="font-weight: 600;">${h}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    renderActivities() {
        return `
            <div class="card" style="margin-bottom: 2rem;">
                <h3>Things to Do</h3>
                <div class="activities-list" style="margin-top: 1rem;">
                    ${this.destination.activities.map(activity => `
                        <div class="activity-item" style="padding: 0.75rem; background: var(--off-white); border-radius: var(--radius-md); margin-bottom: 0.75rem; display: flex; align-items: center;">
                            <span style="font-size: 1.25rem; margin-right: 1rem;">🎯</span>
                            <span>${activity}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    renderNearbyPlaces() {
        return `
            <div class="card" style="margin-bottom: 2rem;">
                <h3>Nearby Attractions</h3>
                <ul style="list-style: none; padding: 0; margin-top: 1rem;">
                    ${this.destination.nearbyPlaces.map(place => `
                        <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--light-gray);">
                            <span style="margin-right: 0.5rem;">📍</span>
                            ${place}
                        </li>
                    `).join('')}
                </ul>
            </div>
        `;
    }

    renderQuickInfo() {
        return `
            <div class="card" style="margin-bottom: 1.5rem;">
                <h3>Quick Info</h3>
                <div style="margin-top: 1rem;">
                    <div class="info-row" style="padding: 0.75rem 0; border-bottom: 1px solid var(--light-gray);">
                        <strong>Best Time:</strong><br>
                        <span style="color: var(--dark-gray);">${this.destination.bestTime}</span>
                    </div>
                    <div class="info-row" style="padding: 0.75rem 0; border-bottom: 1px solid var(--light-gray);">
                        <strong>Budget Range:</strong><br>
                        <span style="color: var(--primary); font-weight: 600;">₹${this.destination.budgetRange}</span>
                    </div>
                    <div class="info-row" style="padding: 0.75rem 0; border-bottom: 1px solid var(--light-gray);">
                        <strong>Crowd Level:</strong><br>
                        <span class="badge badge-success">${this.destination.crowdLevel}</span>
                    </div>
                    <div class="info-row" style="padding: 0.75rem 0;">
                        <strong>Rating:</strong><br>
                        <span style="color: var(--accent);">⭐ ${this.destination.rating}/5</span>
                        <span style="color: var(--gray); font-size: 0.875rem;"> (${this.destination.reviews} reviews)</span>
                    </div>
                </div>
            </div>
        `;
    }

    renderBookingCard() {
        return `
            <div class="card card-gradient">
                <h3 style="color: white; margin-bottom: 1rem;">Plan Your Visit</h3>
                <p style="color: rgba(255,255,255,0.9); margin-bottom: 1.5rem;">
                    Ready to explore ${this.destination.name}?
                </p>
                <a href="#/itinerary-planner" class="btn btn-lg" style="width: 100%; background: white; color: var(--primary); margin-bottom: 0.75rem;">
                    Create Itinerary
                </a>
                <a href="#/stays" class="btn btn-lg btn-outline" style="width: 100%; color: white; border-color: white;">
                    Find Accommodation
                </a>
            </div>
        `;
    }

    renderReviews() {
        const mockReviews = [
            { name: 'Priya Sharma', rating: 5, text: 'Absolutely stunning! A hidden paradise away from crowds.', date: '2 weeks ago' },
            { name: 'Rajesh Kumar', rating: 4, text: 'Beautiful destination, perfect for nature lovers and peace seekers.', date: '1 month ago' },
            { name: 'Anita Desai', rating: 5, text: 'Exceeded expectations! The local culture and scenery are incredible.', date: '2 months ago' }
        ];

        return `
            <div class="card">
                <h3>Traveler Reviews</h3>
                <div style="margin-top: 1.5rem;">
                    ${mockReviews.map(review => `
                        <div class="review-card" style="padding: 1rem; background: var(--off-white); border-radius: var(--radius-md); margin-bottom: 1rem;">
                            <div class="flex-between" style="margin-bottom: 0.5rem;">
                                <strong>${review.name}</strong>
                                <span style="color: var(--gray); font-size: 0.875rem;">${review.date}</span>
                            </div>
                            <div style="color: var(--accent); margin-bottom: 0.5rem;">
                                ${'⭐'.repeat(review.rating)}
                            </div>
                            <p style="margin: 0; color: var(--dark-gray);">${review.text}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    async init() {
        await this.loadDestination();

        // Re-render page with loaded data
        const mainContent = document.getElementById('main-content');
        if (mainContent && this.destination) {
            mainContent.innerHTML = this.render();
        }
    }
}
