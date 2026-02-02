// ==========================================
// HOME PAGE - Hero-Level Landing
// ==========================================

export class HomePage {
    constructor(authManager) {
        this.authManager = authManager;
    }

    render() {
        return `
            <div class="home-page">
                ${this.renderHero()}
                ${this.renderFeatures()}
                ${this.renderTrendingDestinations()}
                ${this.renderFestivalsTimeline()}
                ${this.renderCTA()}
            </div>
        `;
    }

    renderHero() {
        return `
            <section class="hero-section">
                <div class="hero-overlay"></div>
                <div class="container">
                    <div class="hero-content text-center">
                        <h1 class="hero-title fade-in-up">
                            Discover <span style="color: white; font-weight: 900;">Hidden Bharat</span>
                        </h1>
                        <p class="hero-subtitle fade-in-up" style="animation-delay: 0.2s;">
                            Explore India's Underrated Destinations • Festival-Based Travel • Crowd Avoidance
                        </p>
                        <div class="hero-actions fade-in-up" style="animation-delay: 0.4s;">
                            <a href="#/destinations" class="btn btn-primary btn-lg" style="background: white; color: #FF6B35; font-weight: 700; gap: 0.5rem;">
                                <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                                    <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/>
                                </svg>
                                Explore Destinations
                            </a>
                            <a href="#/itinerary-planner" class="btn btn-lg" style="background: rgba(255,255,255,0.2); color: white; border: 2px solid white; font-weight: 600; backdrop-filter: blur(10px); gap: 0.5rem;">
                                <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                                    <path d="M5.5 2A1.5 1.5 0 0 0 4 3.5v1A1.5 1.5 0 0 0 5.5 6h5A1.5 1.5 0 0 0 12 4.5v-1A1.5 1.5 0 0 0 10.5 2h-5zM5 4.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-5a.5.5 0 0 1-.5-.5v-1z"/>
                                    <path d="M1 7v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7H1zm2 1h10v6H3V8z"/>
                                </svg>
                                Plan Your Trip
                            </a>
                        </div>
                        
                        <div class="hero-stats fade-in-up" style="animation-delay: 0.6s;">
                            <div class="stat-item">
                                <h3 class="stat-number">30+</h3>
                                <p class="stat-label">Hidden Destinations</p>
                            </div>
                            <div class="stat-item">
                                <h3 class="stat-number">15+</h3>
                                <p class="stat-label">Cultural Festivals</p>
                            </div>
                            <div class="stat-item">
                                <h3 class="stat-number">100+</h3>
                                <p class="stat-label">Unique Stays</p>
                            </div>
                        </div>
                    </div>
                </div>

                <style>
                    .hero-section {
                        position: relative;
                        min-height: 90vh;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        background: linear-gradient(135deg, #FF6B35 0%, #F7931E 25%, #FF8C42 50%, #F76707 75%, #FF6B35 100%);
                        background-size: 200% 200%;
                        animation: gradientShift 15s ease infinite;
                        color: white;
                        overflow: hidden;
                    }
                    
                    @keyframes gradientShift {
                        0%, 100% { background-position: 0% 50%; }
                        50% { background-position: 100% 50%; }
                    }

                    .hero-overlay {
                        position: absolute;
                        top: 0;
                        left: 0;
                        right: 0;
                        bottom: 0;
                        background: 
                            radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.15) 0%, transparent 50%),
                            radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
                            url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="rgba(255,255,255,0.1)" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path></svg>') 
                            bottom center / 100% auto no-repeat;
                    }

                    .hero-content {
                        position: relative;
                        z-index: 2;
                        padding: 2rem 0;
                    }

                    .hero-title {
                        font-size: clamp(2.5rem, 6vw, 4.5rem);
                        margin-bottom: 1.5rem;
                        color: white;
                        text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
                        animation: fadeInUp 1s cubic-bezier(0.16, 1, 0.3, 1) both;
                    }

                    .hero-subtitle {
                        font-size: clamp(1.1rem, 2vw, 1.5rem);
                        margin-bottom: 2.5rem;
                        opacity: 0.95;
                        max-width: 800px;
                        margin-left: auto;
                        margin-right: auto;
                        text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
                        color: white;
                    }

                    .hero-actions {
                        display: flex;
                        gap: 1.5rem;
                        justify-content: center;
                        flex-wrap: wrap;
                        margin-bottom: 3rem;
                    }
                    
                    .hero-actions .btn {
                        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
                    }

                    .hero-stats {
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
                        gap: 2rem;
                        max-width: 800px;
                        margin: 0 auto;
                    }

                    .stat-item {
                        padding: 1.5rem;
                        background: rgba(255, 255, 255, 0.18);
                        backdrop-filter: blur(15px) saturate(1.5);
                        border-radius: var(--radius-xl);
                        border: 1px solid rgba(255, 255, 255, 0.3);
                        transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
                        box-shadow: none;
                    }
                    
                    .stat-item:hover {
                        transform: translateY(-8px) scale(1.05);
                        background: rgba(255, 255, 255, 0.25);
                        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.2);
                        border-color: rgba(255, 255, 255, 0.5);
                    }

                    .stat-number {
                        font-size: 2.5rem;
                        font-weight: 800;
                        margin-bottom: 0.5rem;
                        color: white;
                        text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
                    }

                    .stat-label {
                        font-size: 1rem;
                        opacity: 0.95;
                        margin: 0;
                        color: white;
                    }
                </style>
            </section>
        `;
    }

    renderFeatures() {
        return `
            <section class="section features-section">
                <div class="container">
                    <h2 class="text-center reveal">Why Choose Hidden Bharat?</h2>
                    <p class="text-center reveal" style="margin-bottom: 3rem; color: var(--dark-gray);">
                        Smart cultural travel for authentic India experiences
                    </p>

                    <div class="grid grid-3">
                        <div class="feature-card card hover-lift reveal reveal-delay-1">
                            <div class="feature-icon" style="background: linear-gradient(135deg, #FF6B35, #F7931E); color: white; width: 70px; height: 70px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                                <svg width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
                                    <path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm7.5-6.923c-.67.204-1.335.82-1.887 1.855A7.97 7.97 0 0 0 5.145 4H7.5V1.077zM4.09 4a9.267 9.267 0 0 1 .64-1.539 6.7 6.7 0 0 1 .597-.933A7.025 7.025 0 0 0 2.255 4H4.09zm-.582 3.5c.03-.877.138-1.718.312-2.5H1.674a6.958 6.958 0 0 0-.656 2.5h2.49zM4.847 5a12.5 12.5 0 0 0-.338 2.5H7.5V5H4.847zM8.5 5v2.5h2.99a12.495 12.495 0 0 0-.337-2.5H8.5zM4.51 8.5a12.5 12.5 0 0 0 .337 2.5H7.5V8.5H4.51zm3.99 0V11h2.653c.187-.765.306-1.608.338-2.5H8.5zM5.145 12c.138.386.295.744.468 1.068.552 1.035 1.218 1.65 1.887 1.855V12H5.145zm.182 2.472a6.696 6.696 0 0 1-.597-.933A9.268 9.268 0 0 1 4.09 12H2.255a7.024 7.024 0 0 0 3.072 2.472zM3.82 11a13.652 13.652 0 0 1-.312-2.5h-2.49c.062.89.291 1.733.656 2.5H3.82zm6.853 3.472A7.024 7.024 0 0 0 13.745 12H11.91a9.27 9.27 0 0 1-.64 1.539 6.688 6.688 0 0 1-.597.933zM8.5 12v2.923c.67-.204 1.335-.82 1.887-1.855.173-.324.33-.682.468-1.068H8.5zm3.68-1h2.146c.365-.767.594-1.61.656-2.5h-2.49a13.65 13.65 0 0 1-.312 2.5zm2.802-3.5a6.959 6.959 0 0 0-.656-2.5H12.18c.174.782.282 1.623.312 2.5h2.49zM11.27 2.461c.247.464.462.98.64 1.539h1.835a7.024 7.024 0 0 0-3.072-2.472c.218.284.418.598.597.933zM10.855 4a7.966 7.966 0 0 0-.468-1.068C9.835 1.897 9.17 1.282 8.5 1.077V4h2.355z"/>
                                </svg>
                            </div>
                            <h3>Crowd Avoidance</h3>
                            <p>Discover serene, underrated destinations away from tourist crowds for peaceful exploration.</p>
                        </div>

                        <div class="feature-card card hover-lift reveal reveal-delay-2">
                            <div class="feature-icon" style="background: linear-gradient(135deg, #138808, #2D6A4F); color: white; width: 70px; height: 70px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                                <svg width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
                                    <path d="M8.5 6.5a.5.5 0 0 0-1 0v3.362l-1.429 2.38a.5.5 0 1 0 .858.515l1.5-2.5A.5.5 0 0 0 8.5 9.5V6.5z"/>
                                    <path d="M6.5 0a.5.5 0 0 0 0 1H7v1.07a7.001 7.001 0 0 0-3.273 12.474l-.602.602a.5.5 0 0 0 .707.708l.746-.746A6.97 6.97 0 0 0 8 16a6.97 6.97 0 0 0 3.422-.892l.746.746a.5.5 0 0 0 .707-.708l-.601-.602A7.001 7.001 0 0 0 9 2.07V1h.5a.5.5 0 0 0 0-1h-3zm1.038 3.018a6.093 6.093 0 0 1 .924 0 6 6 0 1 1-.924 0zM0 3.5c0 .753.333 1.429.86 1.887A8.035 8.035 0 0 1 4.387 1.86 2.5 2.5 0 0 0 0 3.5zM13.5 1c-.753 0-1.429.333-1.887.86a8.035 8.035 0 0 1 3.527 3.527A2.5 2.5 0 0 0 13.5 1z"/>
                                </svg>
                            </div>
                            <h3>Festival Intelligence</h3>
                            <p>Plan trips around authentic cultural festivals and events for immersive experiences.</p>
                        </div>

                        <div class="feature-card card hover-lift reveal reveal-delay-3">
                            <div class="feature-icon" style="background: linear-gradient(135deg, #FFD700, #FFA500); color: white; width: 70px; height: 70px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                                <svg width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
                                    <path d="M4 10.781c.148 1.667 1.513 2.85 3.591 3.003V15h1.043v-1.216c2.27-.179 3.678-1.438 3.678-3.3 0-1.59-.947-2.51-2.956-3.028l-.722-.187V3.467c1.122.11 1.879.714 2.07 1.616h1.47c-.166-1.6-1.54-2.748-3.54-2.875V1H7.591v1.233c-1.939.23-3.27 1.472-3.27 3.156 0 1.454.966 2.483 2.661 2.917l.61.162v4.031c-1.149-.17-1.94-.8-2.131-1.718H4zm3.391-3.836c-1.043-.263-1.6-.825-1.6-1.616 0-.944.704-1.641 1.8-1.828v3.495l-.2-.05zm1.591 1.872c1.287.323 1.852.859 1.852 1.769 0 1.097-.826 1.828-2.2 1.939V8.73l.348.086z"/>
                                </svg>
                            </div>
                            <h3>Budget-Aware Planning</h3>
                            <p>Smart itineraries tailored to your budget with transparent cost breakdowns.</p>
                        </div>

                        <div class="feature-card card hover-lift reveal reveal-delay-4">
                            <div class="feature-icon" style="background: linear-gradient(135deg, #004E89, #1A6BA8); color: white; width: 70px; height: 70px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                                <svg width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
                                    <path fill-rule="evenodd" d="M8 4a.5.5 0 0 1 .5.5V6a.5.5 0 0 1-1 0V4.5A.5.5 0 0 1 8 4zM3.732 5.732a.5.5 0 0 1 .707 0l.915.914a.5.5 0 1 1-.708.708l-.914-.915a.5.5 0 0 1 0-.707zM2 10a.5.5 0 0 1 .5-.5h1.586a.5.5 0 0 1 0 1H2.5A.5.5 0 0 1 2 10zm9.5 0a.5.5 0 0 1 .5-.5h1.5a.5.5 0 0 1 0 1H12a.5.5 0 0 1-.5-.5zm.754-4.246a.389.389 0 0 0-.527-.02L7.547 9.31a.91.91 0 1 0 1.302 1.258l3.434-4.297a.389.389 0 0 0-.029-.518z"/>
                                    <path fill-rule="evenodd" d="M0 10a8 8 0 1 1 15.547 2.661c-.442 1.253-1.845 1.602-2.932 1.25C11.309 13.488 9.475 13 8 13c-1.474 0-3.31.488-4.615.911-1.087.352-2.49.003-2.932-1.25A7.988 7.988 0 0 1 0 10zm8-7a7 7 0 0 0-6.603 9.329c.203.575.923.876 1.68.63C4.397 12.533 6.358 12 8 12s3.604.532 4.923.96c.757.245 1.477-.056 1.68-.631A7 7 0 0 0 8 3z"/>
                                </svg>
                            </div>
                            <h3>Hidden Gems</h3>
                            <p>Curated list of 30+ underrated destinations across India waiting to be explored.</p>
                        </div>

                        <div class="feature-card card hover-lift reveal reveal-delay-5">
                            <div class="feature-icon" style="background: linear-gradient(135deg, #D2691E, #CD853F); color: white; width: 70px; height: 70px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                                <svg width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
                                    <path d="M8.707 1.5a1 1 0 0 0-1.414 0L.646 8.146a.5.5 0 0 0 .708.708L2 8.207V13.5A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5V8.207l.646.647a.5.5 0 0 0 .708-.708L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293L8.707 1.5zM13 7.207V13.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V7.207l5-5 5 5z"/>
                                </svg>
                            </div>
                            <h3>Local Stays</h3>
                            <p>Authentic homestays and eco-resorts supporting local communities and culture.</p>
                        </div>

                        <div class="feature-card card hover-lift reveal reveal-delay-6">
                            <div class="feature-icon" style="background: linear-gradient(135deg, #6366F1, #8B5CF6); color: white; width: 70px; height: 70px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                                <svg width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
                                    <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z"/>
                                </svg>
                            </div>
                            <h3>Best Time Guidance</h3>
                            <p>Season and weather recommendations ensuring optimal travel experiences.</p>
                        </div>
                    </div>
                </div>

                <style>
                    .features-section {
                        background: var(--off-white);
                    }

                    .feature-card {
                        text-align: center;
                        padding: 2rem;
                    }

                    .feature-card h3 {
                        color: var(--charcoal);
                        margin-bottom: 1rem;
                    }

                    .feature-card p {
                        color: var(--dark-gray);
                    }
                </style>
            </section>
        `;
    }

    renderTrendingDestinations() {
        return `
            <section class="section trending-section">
                <div class="container">
                    <div class="section-header flex-between">
                        <div>
                            <h2 class="reveal-left">Trending Destinations</h2>
                            <p class="reveal-left" style="color: var(--dark-gray);">
                                Most popular underrated places this season
                            </p>
                        </div>
                        <a href="#/destinations" class="btn btn-primary reveal-right">View All</a>
                    </div>

                    <div class="grid grid-3" style="margin-top: 2rem;">
                        ${this.getTrendingDestinations().map((dest, index) => `
                            <a href="#/destination/${dest.id}" class="destination-card card hover-lift reveal reveal-delay-${index + 1}" style="text-decoration: none; color: inherit; padding: 0; overflow: hidden;">
                                <div class="img-zoom" style="overflow: hidden; border-radius: var(--radius-lg) var(--radius-lg) 0 0;">
                                    <img src="${dest.image}" alt="${dest.name}" style="width: 100%; height: 220px; object-fit: cover; display: block; transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);">
                                </div>
                                <div style="padding: 1.5rem;">
                                    <div class="flex-between" style="align-items: flex-start; margin-bottom: 0.5rem;">
                                        <h3 style="margin: 0; font-size: 1.5rem;">${dest.name}</h3>
                                        <span class="badge badge-warning">Trending</span>
                                    </div>
                                    <p style="color: var(--dark-gray); font-size: 0.875rem; margin-bottom: 0.75rem;">
                                        📍 ${dest.state}
                                    </p>
                                    <p style="margin-bottom: 1rem;">${dest.description.substring(0, 100)}...</p>
                                    <div class="flex-between" style="align-items: center;">
                                        <div>
                                            <span style="color: var(--accent);">⭐ ${dest.rating}</span>
                                            <span style="color: var(--gray); font-size: 0.875rem;"> (${dest.reviews})</span>
                                        </div>
                                        <span class="badge">${dest.crowdLevel} Crowd</span>
                                    </div>
                                </div>
                            </a>
                        `).join('')}
                    </div>
                </div>
            </section>
        `;
    }

    renderFestivalsTimeline() {
        const months = ['January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'];

        // Smart curation: Get current month and next 2 months for "Upcoming" view
        const currentMonthIndex = new Date().getMonth();
        const upcomingMonths = [];
        for (let i = 0; i < 3; i++) {
            upcomingMonths.push(months[(currentMonthIndex + i) % 12]);
        }

        return `
            <section class="section festivals-section bg-secondary">
                <div class="container">
                    <h2 class="text-center reveal" style="color: white;">Upcoming Cultural Festivals</h2>
                    <p class="text-center reveal" style="color: rgba(255,255,255,0.9); margin-bottom: 3rem;">
                        Curated selection of vibrant cultural experiences happening soon
                    </p>

                    <div class="festivals-grid grid grid-3">
                        ${upcomingMonths.map((month, index) => {
            const festival = this.getFestivalForMonth(month);
            // Add 'This Month' badge to the first item
            const badge = index === 0 ? '<span class="badge-upcoming">This Month</span>' : '';

            return `
                            <div class="festival-month card hover-lift reveal reveal-delay-${(index % 3) + 1}" style="padding: 0; overflow: hidden; border: none; height: 100%; position: relative;">
                                ${badge}
                                <div style="height: 180px; overflow: hidden;">
                                    <img src="${festival.image}" alt="${festival.name}" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease;">
                                </div>
                                <div style="padding: 1.5rem; background: white;">
                                    <h4 style="color: var(--primary); margin-bottom: 0.5rem; font-size: 1.1rem; display: flex; justify-content: space-between; align-items: center;">
                                        ${month}
                                        <i class="fas fa-calendar-alt" style="font-size: 0.9rem; opacity: 0.7;"></i>
                                    </h4>
                                    <h5 style="color: var(--charcoal); margin-bottom: 0.75rem; font-size: 1.15rem; font-weight: 600;">${festival.name}</h5>
                                    <p style="color: var(--dark-gray); font-size: 0.9rem; margin-bottom: 1.25rem; display: flex; align-items: center; gap: 0.5rem;">
                                        <i class="fas fa-map-marker-alt" style="color: var(--primary);"></i> ${festival.location}
                                    </p>
                                    <a href="#/festivals" class="btn btn-outline-primary" style="width: 100%;">
                                        Explore Details
                                    </a>
                                </div>
                            </div>
                            `;
        }).join('')}
                    </div>

                    <div class="text-center" style="margin-top: 4rem;">
                        <p style="color: rgba(255,255,255,0.8); margin-bottom: 1rem; font-size: 0.9rem;">Looking to plan further ahead?</p>
                        <a href="#/festivals" class="btn btn-primary btn-lg shadow-lg" style="min-width: 250px;">
                            View Full Festival Calendar <i class="fas fa-arrow-right" style="margin-left: 0.5rem;"></i>
                        </a>
                    </div>
                </div>

                <style>
                    .festivals-section {
                        background: var(--gradient-secondary);
                        padding: 5rem 0;
                        position: relative;
                    }
                    /* Subtle pattern overlay */
                    .festivals-section::before {
                        content: '';
                        position: absolute;
                        top: 0;
                        left: 0;
                        right: 0;
                        height: 100%;
                        background: radial-gradient(circle at center, rgba(255,255,255,0.05) 0%, transparent 70%);
                        pointer-events: none;
                    }
                    .festival-month:hover img {
                        transform: scale(1.1);
                    }
                    .badge-upcoming {
                        position: absolute;
                        top: 15px;
                        right: 15px;
                        background: var(--primary);
                        color: white;
                        padding: 0.35rem 0.85rem;
                        border-radius: 50px;
                        font-size: 0.75rem;
                        font-weight: 600;
                        letter-spacing: 0.5px;
                        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                        z-index: 10;
                    }
                </style>
            </section>
        `;
    }




    renderCTA() {
        return `
            <section class="section cta-section">
                <div class="container">
                    <div class="cta-card card-gradient text-center reveal scale-in">
                        <h2 style="color: white; margin-bottom: 1.5rem;">Ready to Explore Hidden India?</h2>
                        <p style="color: rgba(255,255,255,0.95); margin-bottom: 2rem; font-size: 1.125rem;">
                            Let our smart itinerary planner create your perfect journey
                        </p>
                        <a href="#/itinerary-planner" class="btn btn-lg" style="background: white; color: var(--primary);">
                            ✨ Create Your Itinerary
                        </a>
                    </div>
                </div>

                <style>
                    .cta-card {
                        padding: 4rem 2rem;
                        box-shadow: var(--shadow-2xl);
                    }
                </style>
            </section>
        `;
    }

    getTrendingDestinations() {
        // Mock trending destinations - top 3
        return [
            {
                id: 'spiti-valley',
                name: 'Spiti Valley',
                state: 'Himachal Pradesh',
                description: 'A high-altitude cold desert with ancient monasteries, stunning landscapes, and remote villages.',
                image: 'https://images.unsplash.com/photo-1626621341920-c5a319e80d1e?w=800',
                rating: 4.9,
                reviews: 342,
                crowdLevel: 'Low'
            },
            {
                id: 'ziro-valley',
                name: 'Ziro Valley',
                state: 'Arunachal Pradesh',
                description: 'A picturesque valley with emerald rice fields, tribal villages, and the famous Ziro Music Festival.',
                image: 'https://images.unsplash.com/photo-1604309126792-22c7ad0dca01?w=800',
                rating: 4.9,
                reviews: 98,
                crowdLevel: 'Very Low'
            },
            {
                id: 'gokarna',
                name: 'Gokarna',
                state: 'Karnataka',
                description: 'A serene coastal town with beautiful beaches, ancient temples, and a bohemian vibe.',
                image: 'https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?w=800',
                rating: 4.7,
                reviews: 428,
                crowdLevel: 'Moderate'
            }
        ];
    }

    getFestivalForMonth(month) {
        const festivals = {
            'January': {
                name: 'Makar Sankranti',
                location: 'Gujarat/National',
                image: 'https://images.unsplash.com/photo-1579781354199-56d6a505b8f6?w=800'
            },
            'February': {
                name: 'Goa Carnival',
                location: 'Goa',
                image: 'https://images.unsplash.com/photo-1560840067-ddcaeb7831d2?w=800'
            },
            'March': {
                name: 'Holi (Lathmar)',
                location: 'Mathura, UP',
                image: 'https://images.unsplash.com/photo-1583248369069-9d91f1640fe2?w=800'
            },
            'April': {
                name: 'Rongali Bihu',
                location: 'Assam',
                image: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=800'
            },
            'May': {
                name: 'Moatsu Festival',
                location: 'Nagaland',
                image: 'https://images.unsplash.com/photo-1605636070621-65c27636e063?w=800'
            },
            'June': {
                name: 'Hemis Festival',
                location: 'Ladakh',
                image: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=800'
            },
            'July': {
                name: 'Rath Yatra',
                location: 'Puri, Odisha',
                image: 'https://images.unsplash.com/photo-1628062194682-1c2541a7d188?w=800'
            },
            'August': {
                name: 'Onam',
                location: 'Kerala',
                image: 'https://images.unsplash.com/photo-1606214174585-fe31582dc6ee?w=800'
            },
            'September': {
                name: 'Ziro Festival',
                location: 'Arunachal Pradesh',
                image: 'https://images.unsplash.com/photo-1470229722913-7ea56488b924?w=800'
            },
            'October': {
                name: 'Durga Puja',
                location: 'Kolkata, WB',
                image: 'https://images.unsplash.com/photo-1570158659223-2895f32a265b?w=800'
            },
            'November': {
                name: 'Pushkar Fair',
                location: 'Rajasthan',
                image: 'https://images.unsplash.com/photo-1574083220136-5603f7bec38c?w=800'
            },
            'December': {
                name: 'Hornbill Festival',
                location: 'Nagaland',
                image: 'https://images.unsplash.com/photo-1605636070621-65c27636e063?w=800'
            }
        };
        return festivals[month] || { name: 'Festival', location: 'India', image: '' };
    }

    init() {
        // Initialize scroll animations
        setTimeout(() => {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            }, observerOptions);

            document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
                observer.observe(el);
            });
        }, 100);
    }
}
