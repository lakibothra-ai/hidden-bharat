// ==========================================
// FOOTER COMPONENT
// ==========================================

export function renderFooter() {
    return `
        <div class="footer-container bg-secondary">
            <div class="container">
                <div class="footer-content">
                    <div class="footer-grid grid grid-4">
                        <div class="footer-section">
                            <h3 class="text-gradient">Hidden Bharat</h3>
                            <p style="color: rgba(255,255,255,0.8);">
                                Discover India's underrated destinations and experience 
                                authentic cultural travel.
                            </p>
                        </div>

                        <div class="footer-section">
                            <h4 style="color: white;">Quick Links</h4>
                            <ul class="footer-links">
                                <li><a href="#/destinations">Destinations</a></li>
                                <li><a href="#/festivals">Festivals</a></li>
                                <li><a href="#/stays">Places to Stay</a></li>
                                <li><a href="#/about">About Project</a></li>
                            </ul>
                        </div>

                        <div class="footer-section">
                            <h4 style="color: white;">Resources</h4>
                            <ul class="footer-links">
                                <li><a href="#/itinerary-planner">Trip Planner</a></li>
                                <li><a href="#/">Travel Tips</a></li>
                                <li><a href="#/">Budget Guide</a></li>
                                <li><a href="#/">Best Seasons</a></li>
                            </ul>
                        </div>

                        <div class="footer-section">
                            <h4 style="color: white;">Connect</h4>
                            <p style="color: rgba(255,255,255,0.8);">
                                Follow us for travel inspiration and updates on hidden gems.
                            </p>
                            <div class="social-links" style="margin-top: 1rem;">
                                <span style="color: rgba(255,255,255,0.6);">📱 Instagram</span>
                                <span style="color: rgba(255,255,255,0.6);">🐦 Twitter</span>
                                <span style="color: rgba(255,255,255,0.6);">📘 Facebook</span>
                            </div>
                        </div>
                    </div>

                    <div class="divider" style="background: rgba(255,255,255,0.2);"></div>

                    <div class="footer-bottom flex-between" style="color: rgba(255,255,255,0.8);">
                        <p>&copy; 2026 Hidden Bharat. Academic Project for Final Year Evaluation.</p>
                        <p>Built with ❤️ for Discovering India</p>
                    </div>
                </div>
            </div>
        </div>

        <style>
            .footer-container {
                padding: 3rem 0 1.5rem;
                margin-top: 4rem;
            }

            .footer-content {
                color: white;
            }

            .footer-grid {
                margin-bottom: 2rem;
            }

            .footer-section h4 {
                margin-bottom: 1rem;
                color: white;
            }

            .footer-links {
                list-style: none;
                padding: 0;
            }

            .footer-links li {
                margin-bottom: 0.5rem;
            }

            .footer-links a {
                color: rgba(255, 255, 255, 0.8);
                text-decoration: none;
                transition: color 0.3s;
            }

            .footer-links a:hover {
                color: var(--accent);
            }

            .footer-bottom {
                padding-top: 1rem;
                font-size: 0.875rem;
            }

            @media (max-width: 768px) {
                .footer-grid {
                    grid-template-columns: 1fr;
                    gap: 2rem;
                }

                .footer-bottom {
                    flex-direction: column;
                    text-align: center;
                    gap: 0.5rem;
                }
            }
        </style>
    `;
}
