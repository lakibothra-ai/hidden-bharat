// ==========================================
// ABOUT PAGE - Academic Documentation
// ==========================================

export class AboutPage {
    constructor(authManager) {
        this.authManager = authManager;
    }

    render() {
        return `
            <div class="about-page">
                <section class="page-header bg-primary">
                    <div class="container text-center">
                        <h1 class="fade-in-down" style="color: white;">About Hidden Bharat</h1>
                        <p class="fade-in-up" style="color: rgba(255,255,255,0.9); font-size: 1.25rem;">
                            Final Year Project Documentation
                        </p>
                    </div>
                </section>

                <section class="section">
                    <div class="container" style="max-width: 900px;">
                        ${this.renderProblemStatement()}
                        ${this.renderObjectives()}
                        ${this.renderExistingSystem()}
                        ${this.renderProposedSystem()}
                        ${this.renderArchitecture()}
                        ${this.renderTechnologies()}
                        ${this.renderModules()}
                        ${this.renderFutureEnhancements()}
                    </div>
                </section>
            </div>
        `;
    }

    renderProblemStatement() {
        return `
            <div class="card" style="margin-bottom: 2rem;">
                <h2>Problem Statement</h2>
                <p style="font-size: 1.125rem; line-height: 1.8;">
                    Indian tourism faces challenges of over-crowding at popular destinations, 
                    uneven distribution of tourists, and lack of awareness about underrated gems. 
                    Mainstream travel platforms focus on commercialized locations, leading to:
                </p>
                <ul style="padding-left: 1.5rem; line-height: 1.8;">
                    <li><strong>Over-tourism:</strong> Degradation of popular sites due to excessive crowds</li>
                    <li><strong>Hidden gems neglected:</strong> Beautiful destinations remain unexplored</li>
                    <li><strong>Poor trip planning:</strong> Lack of season, festival, and budget-aware guidance</li>
                    <li><strong>Limited local tourism support:</strong> Underrated areas don't benefit economically</li>
                </ul>
            </div>
        `;
    }

    renderObjectives() {
        return `
            <div class="card" style="margin-bottom: 2rem;">
                <h2>Project Objectives</h2>
                <div class="objectives-grid grid grid-2" style="margin-top: 1rem; gap: 1rem;">
                    <div style="padding: 1.5rem; background: var(--off-white); border-radius: var(--radius-lg);">
                        <h4 style="color: var(--primary); margin-bottom: 0.75rem;">🎯 Promote Underrated Destinations</h4>
                        <p style="margin: 0;">Create awareness about India's hidden gems and reduce over-tourism</p>
                    </div>
                    <div style="padding: 1.5rem; background: var(--off-white); border-radius: var(--radius-lg);">
                        <h4 style="color: var(--primary); margin-bottom: 0.75rem;">🎭 Festival-Based Travel</h4>
                        <p style="margin: 0;">Enable cultural immersion through festival-centric planning</p>
                    </div>
                    <div style="padding: 1.5rem; background: var(--off-white); border-radius: var(--radius-lg);">
                        <h4 style="color: var(--primary); margin-bottom: 0.75rem;">💰 Budget-Aware Planning</h4>
                        <p style="margin: 0;">Provide transparent cost breakdowns and budget-based recommendations</p>
                    </div>
                    <div style="padding: 1.5rem; background: var(--off-white); border-radius: var(--radius-lg);">
                        <h4 style="color: var(--primary); margin-bottom: 0.75rem;">🏠 Support Local Tourism</h4>
                        <p style="margin: 0;">Connect travelers with local stays and support community economies</p>
                    </div>
                </div>
            </div>
        `;
    }

    renderExistingSystem() {
        return `
            <div class="card" style="margin-bottom: 2rem;">
                <h2>Existing System Analysis</h2>
                <p style="font-size: 1.125rem; line-height: 1.8; margin-bottom: 1.5rem;">
                    Current tourism platforms like MakeMyTrip, Booking.com, and TripAdvisor:
                </p>
                <div style="background: rgba(239, 68, 68, 0.1); padding: 1.5rem; border-radius: var(--radius-lg); border-left: 4px solid #EF4444;">
                    <h4 style="color: #DC2626; margin-bottom: 1rem;">Limitations:</h4>
                    <ul style="margin: 0; padding-left: 1.5rem;">
                        <li>Focus on popular, commercialized destinations</li>
                        <li>No crowd-avoidance or underrated destination filters</li>
                        <li>Limited cultural/festival integration</li>
                        <li>Generic itineraries without personalization</li>
                        <li>No support for local homestays and eco-tourism</li>
                    </ul>
                </div>
            </div>
        `;
    }

    renderProposedSystem() {
        return `
            <div class="card" style="margin-bottom: 2rem;">
                <h2>Proposed System: Hidden Bharat</h2>
                <p style="font-size: 1.125rem; line-height: 1.8;">
                    A smart cultural travel platform focusing on underrated destinations, 
                    festival-based planning, and sustainable tourism.
                </p>
                <div style="background: rgba(19, 136, 8, 0.1); padding: 1.5rem; border-radius: var(--radius-lg); border-left: 4px solid var(--india-green); margin-top: 1.5rem;">
                    <h4 style="color: var(--india-green); margin-bottom: 1rem;">Key Features:</h4>
                    <ul style="margin: 0; padding-left: 1.5rem; line-height: 1.8;">
                        <li>Curated database of 30+ underrated destinations</li>
                        <li>Festival intelligence system with 15+ cultural events</li>
                        <li>Smart itinerary planner with budget breakdown</li>
                        <li>Admin-approved local stays and homestays</li>
                        <li>Crowd-level filtering and best-time recommendations</li>
                        <li>Role-based access (User, Admin, Owner)</li>
                    </ul>
                </div>
            </div>
        `;
    }

    renderArchitecture() {
        return `
            <div class="card" style="margin-bottom: 2rem;">
                <h2>System Architecture</h2>
                <div style="padding: 2rem; background: var(--off-white); border-radius: var(--radius-lg); margin-top: 1rem;">
                    <div style="text-align: center; font-family: monospace; line-height: 2;">
                        <div style="padding: 1rem; background: white; border-radius: var(--radius-md); margin-bottom: 1rem;">
                            <strong>User Interface Layer</strong><br>
                            (HTML5, CSS3, JavaScript ES6)
                        </div>
                        <div style="margin: 0.5rem 0;">⬇️</div>
                        <div style="padding: 1rem; background: white; border-radius: var(--radius-md); margin-bottom: 1rem;">
                            <strong>Routing & State Management</strong><br>
                            (Client-Side Router, Auth Manager)
                        </div>
                        <div style="margin: 0.5rem 0;">⬇️</div>
                        <div style="padding: 1rem; background: white; border-radius: var(--radius-md); margin-bottom: 1rem;">
                            <strong>Business Logic Layer</strong><br>
                            (Page Components, Utilities)
                        </div>
                        <div style="margin: 0.5rem 0;">⬇️</div>
                        <div style="padding: 1rem; background: white; border-radius: var(--radius-md);">
                            <strong>Data Layer</strong><br>
                            (JSON Mock Data - Destinations, Festivals, Stays)
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderTechnologies() {
        return `
            <div class="card" style="margin-bottom: 2rem;">
                <h2>Technologies Used</h2>
                <div class="tech-grid grid grid-2" style="margin-top: 1.5rem; gap: 1.5rem;">
                    <div>
                        <h4 style="color: var(--secondary); margin-bottom: 1rem;">Frontend</h4>
                        <ul style="line-height: 2;">
                            <li><strong>HTML5:</strong> Semantic markup</li>
                            <li><strong>CSS3:</strong> Custom design system, animations</li>
                            <li><strong>JavaScript ES6:</strong> Modules, async/await</li>
                            <li><strong>Google Fonts:</strong> Inter, Poppins</li>
                        </ul>
                    </div>
                    <div>
                        <h4 style="color: var(--secondary); margin-bottom: 1rem;">Architecture</h4>
                        <ul style="line-height: 2;">
                            <li><strong>SPA:</strong> Single Page Application</li>
                            <li><strong>Component-Based:</strong> Modular structure</li>
                            <li><strong>Client-Side Routing:</strong> Hash-based navigation</li>
                            <li><strong>Mock Data:</strong> JSON files for demo</li>
                        </ul>
                    </div>
                </div>
            </div>
        `;
    }

    renderModules() {
        return `
            <div class="card" style="margin-bottom: 2rem;">
                <h2>System Modules</h2>
                <div style="margin-top: 1.5rem;">
                    ${this.renderModule('1. Authentication System', 'Login/Signup with OTP verification, demo credentials, role-based access control')}
                    ${this.renderModule('2. Hidden Destinations Engine', 'Browse 30+ destinations, multi-filter system, detailed pages with reviews')}
                    ${this.renderModule('3. Festival Intelligence', 'Festival discovery, cultural significance, ticket booking UI')}
                    ${this.renderModule('4. Smart Itinerary Planner', 'Budget-based planning, day-wise itineraries, cost breakdown')}
                    ${this.renderModule('5. Accommodation System', 'Homestays, resorts, budget hotels with approval workflow')}
                    ${this.renderModule('6. Admin Dashboard', 'User management, CRUD operations, analytics, approval system')}
                    ${this.renderModule('7. Owner Panel', 'Listing management, performance metrics, admin approval process')}
                </div>
            </div>
        `;
    }

    renderModule(title, description) {
        return `
            <div style="padding: 1rem; border-left: 3px solid var(--primary); background: var(--off-white); margin-bottom: 1rem; border-radius: var(--radius-md);">
                <h4 style="margin-bottom: 0.5rem; color: var(--charcoal);">${title}</h4>
                <p style="margin: 0; color: var(--dark-gray);">${description}</p>
            </div>
        `;
    }

    renderFutureEnhancements() {
        return `
            <div class="card">
                <h2>Future Enhancements</h2>
                <div class="grid grid-2" style="margin-top: 1.5rem; gap: 1rem;">
                    <div style="padding: 1rem; background: var(--off-white); border-radius: var(--radius-md);">
                        <strong>🔗 Real Database Integration</strong><br>
                        <span style="color: var(--dark-gray); font-size: 0.9375rem;">MongoDB/PostgreSQL for production data</span>
                    </div>
                    <div style="padding: 1rem; background: var(--off-white); border-radius: var(--radius-md);">
                        <strong>💳 Payment Gateway</strong><br>
                        <span style="color: var(--dark-gray); font-size: 0.9375rem;">Razorpay/Stripe integration</span>
                    </div>
                    <div style="padding: 1rem; background: var(--off-white); border-radius: var(--radius-md);">
                        <strong>📱 Mobile App</strong><br>
                        <span style="color: var(--dark-gray); font-size: 0.9375rem;">React Native cross-platform app</span>
                    </div>
                    <div style="padding: 1rem; background: var(--off-white); border-radius: var(--radius-md);">
                        <strong>🤖 AI Recommendations</strong><br>
                        <span style="color: var(--dark-gray); font-size: 0.9375rem;">Machine learning for personalized suggestions</span>
                    </div>
                    <div style="padding: 1rem; background: var(--off-white); border-radius: var(--radius-md);">
                        <strong>🌐 Multi-Language Support</strong><br>
                        <span style="color: var(--dark-gray); font-size: 0.9375rem;">Regional languages for wider accessibility</span>
                    </div>
                    <div style="padding: 1rem; background: var(--off-white); border-radius: var(--radius-md);">
                        <strong>📊 Advanced Analytics</strong><br>
                        <span style="color: var(--dark-gray); font-size: 0.9375rem;">Tourism trends and insights dashboard</span>
                    </div>
                </div>
            </div>
        `;
    }

    init() {
        // No dynamic initialization needed for static content
    }
}
