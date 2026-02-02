// ==========================================
// ITINERARY PLANNER PAGE - AI-Style Smart Planning
// ==========================================

import { showToast } from '../utils/animations.js';

export class ItineraryPlannerPage {
    constructor(authManager) {
        this.authManager = authManager;
        this.generatedPlan = null;
    }

    render() {
        return `
            <div class="itinerary-planner-page">
                <section class="page-header bg-primary">
                    <div class="container text-center">
                        <h1 class="fade-in-down" style="color: white;">✨ Smart Itinerary Planner</h1>
                        <p class="fade-in-up" style="color: rgba(255,255,255,0.9); font-size: 1.25rem;">
                            AI-assisted trip planning for your perfect journey
                        </p>
                    </div>
                </section>

                <section class="section">
                    <div class="container">
                        ${this.generatedPlan ? this.renderPlan() : this.renderForm()}
                    </div>
                </section>
            </div>
        `;
    }

    renderForm() {
        return `
            <div class="planner-form card" style="max-width: 800px; margin: 0 auto; padding: 2.5rem;">
                <h2 style="margin-bottom: 1.5rem; text-align: center;">Plan Your Perfect Trip</h2>
                
                <form id="itinerary-form" onsubmit="return false;">
                    <div class="form-group">
                        <label class="form-label">Total Budget (₹)</label>
                        <input type="number" id="budget" class="form-input" placeholder="e.g., 20000" required min="5000" max="100000">
                    </div>

                    <div class="form-group">
                        <label class="form-label">Number of Days</label>
                        <input type="number" id="days" class="form-input" placeholder="e.g., 5" required min="2" max="15">
                    </div>

                    <div class="form-group">
                        <label class="form-label">Travel Style</label>
                        <select id="travel-style" class="form-select" required>
                            <option value="">Select your style</option>
                            <option value="adventure">Adventure & Trekking</option>
                            <option value="culture">Cultural & Heritage</option>
                            <option value="relaxation">Relaxation & Nature</option>
                            <option value="pilgrimage">Spiritual & Pilgrimage</option>
                            <option value="offbeat">Offbeat Exploration</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Preferred Region</label>
                        <select id="region" class="form-select" required>
                            <option value="">Select region</option>
                            <option value="north">North India (Himalayas)</option>
                            <option value="northeast">Northeast India</option>
                            <option value="south">South India</option>
                            <option value="west">West India</option>
                            <option value="central">Central India</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Crowd Preference</label>
                        <select id="crowd" class="form-select" required>
                            <option value="very-low">Avoid all crowds</option>
                            <option value="low">Minimal crowds</option>
                            <option value="moderate">Some tourists okay</option>
                        </select>
                    </div>

                    <button type="submit" class="btn btn-primary btn-lg" style="width: 100%; margin-top: 1rem;">
                        ✨ Generate My Itinerary
                    </button>
                </form>
            </div>
        `;
    }

    renderPlan() {
        const plan = this.generatedPlan;

        return `
            <div class="generated-plan">
                <div class="plan-header card card-gradient text-center" style="margin-bottom: 2rem; padding: 2rem;">
                    <h2 style="color: white; margin-bottom: 1rem;">Your Personalized Itinerary</h2>
                    <p style="color: rgba(255,255,255,0.95); font-size: 1.125rem;">
                        ${plan.days}-Day ${plan.style} Journey to ${plan.destination}
                    </p>
                </div>

                <div class="budget-summary card" style="margin-bottom: 2rem; background: var(--off-white);">
                    <h3>Budget Breakdown</h3>
                    <div class="budget-grid grid grid-4" style="margin-top: 1.5rem;">
                        <div style="text-align: center;">
                            <div style="font-size: 0.875rem; color: var(--gray); margin-bottom: 0.5rem;">Total Budget</div>
                            <div style="font-size: 1.5rem; font-weight: 700; color: var(--primary);">₹${plan.budget.total.toLocaleString()}</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="font-size: 0.875rem; color: var(--gray); margin-bottom: 0.5rem;">Accommodation</div>
                            <div style="font-size: 1.5rem; font-weight: 700;">₹${plan.budget.accommodation.toLocaleString()}</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="font-size: 0.875rem; color: var(--gray); margin-bottom: 0.5rem;">Transport</div>
                            <div style="font-size: 1.5rem; font-weight: 700;">₹${plan.budget.transport.toLocaleString()}</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="font-size: 0.875rem; color: var(--gray); margin-bottom: 0.5rem;">Food & Activities</div>
                            <div style="font-size: 1.5rem; font-weight: 700;">₹${plan.budget.activities.toLocaleString()}</div>
                        </div>
                    </div>
                </div>

                <div class="day-plans">
                    ${plan.itinerary.map((day, index) => `
                        <div class="day-card card" style="margin-bottom: 1.5rem;">
                            <div class="flex-between" style="margin-bottom: 1rem; align-items: flex-start;">
                                <h3 style="margin: 0;">Day ${index + 1}: ${day.title}</h3>
                                <span class="badge">${day.type}</span>
                            </div>
                            <div style="margin-bottom: 1rem;">
                                ${day.activities.map(activity => `
                                    <div style="padding: 0.75rem; background: var(--off-white); border-radius: var(--radius-md); margin-bottom: 0.75rem;">
                                        <div style="font-weight: 600; margin-bottom: 0.25rem;">${activity.time}</div>
                                        <div>${activity.description}</div>
                                    </div>
                                `).join('')}
                            </div>
                            <div class="flex-between" style="padding-top: 1rem; border-top: 1px solid var(--light-gray);">
                                <div>
                                    <strong>Accommodation:</strong> ${day.stay}
                                </div>
                                <div style="font-weight: 600; color: var(--primary);">₹${day.cost.toLocaleString()}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div class="action-buttons flex-center" style="gap: 1rem; margin-top: 2rem;">
                    <button class="btn btn-outline" onclick="window.location.reload()">
                        Create New Plan
                    </button>
                    <button class="btn btn-primary" onclick="alert('Download feature simulated for demo')">
                        📥 Download Itinerary
                    </button>
                </div>
            </div>
        `;
    }

    generateItinerary(budget, days, style, region, crowd) {
        // Smart algorithm simulation
        const destinations = this.getDestinationsByRegion(region);
        const selectedDest = destinations[Math.floor(Math.random() * destinations.length)];

        const accommodation = Math.floor(budget * 0.4);
        const transport = Math.floor(budget * 0.3);
        const activities = budget - accommodation - transport;

        const itinerary = [];
        for (let i = 0; i < days; i++) {
            itinerary.push(this.generateDay(i + 1, selectedDest, style, Math.floor(budget / days)));
        }

        return {
            destination: selectedDest,
            days: days,
            style: this.getStyleName(style),
            budget: {
                total: budget,
                accommodation,
                transport,
                activities
            },
            itinerary
        };
    }

    generateDay(dayNum, destination, style, dayCost) {
        const dayTemplates = [
            {
                title: `Arrival & ${destination}`,
                type: 'Travel',
                activities: [
                    { time: 'Morning', description: 'Arrive and check-in to accommodation' },
                    { time: 'Afternoon', description: 'Local area exploration and lunch' },
                    { time: 'Evening', description: 'Visit main attraction and sunset views' }
                ],
                stay: 'Local Homestay',
                cost: dayCost
            },
            {
                title: `Exploring ${destination}`,
                type: 'Sightseeing',
                activities: [
                    { time: 'Morning', description: 'Visit cultural landmarks and temples' },
                    { time: 'Afternoon', description: 'Traditional cuisine experience' },
                    { time: 'Evening', description: 'Local market and handicrafts shopping' }
                ],
                stay: 'Local Homestay',
                cost: dayCost
            },
            {
                title: 'Adventure & Nature',
                type: 'Activity',
                activities: [
                    { time: 'Morning', description: 'Trekking or nature walk' },
                    { time: 'Afternoon', description: 'Visit nearby hidden spots' },
                    { time: 'Evening', description: 'Relax and enjoy local entertainment' }
                ],
                stay: 'Eco Resort',
                cost: dayCost
            }
        ];

        return dayTemplates[dayNum % dayTemplates.length];
    }

    getDestinationsByRegion(region) {
        const regions = {
            north: ['Chopta', 'Khajjiar', 'Spiti Valley'],
            northeast: ['Tawang', 'Ziro Valley', 'Majuli', 'Dzukou Valley'],
            south: ['Gokarna', 'Dhanushkodi', 'Chettinad'],
            west: ['Gandikota', 'Mandu'],
            central: ['Mandu', 'Sandakphu']
        };
        return regions[region] || regions.north;
    }

    getStyleName(style) {
        const styles = {
            adventure: 'Adventure',
            culture: 'Cultural',
            relaxation: 'Relaxation',
            pilgrimage: 'Spiritual',
            offbeat: 'Offbeat'
        };
        return styles[style] || 'Exploration';
    }

    init() {
        const form = document.getElementById('itinerary-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();

                const budget = parseInt(document.getElementById('budget').value);
                const days = parseInt(document.getElementById('days').value);
                const style = document.getElementById('travel-style').value;
                const region = document.getElementById('region').value;
                const crowd = document.getElementById('crowd').value;

                showToast('Generating your personalized itinerary...', 'info');

                setTimeout(() => {
                    this.generatedPlan = this.generateItinerary(budget, days, style, region, crowd);
                    const mainContent = document.getElementById('main-content');
                    if (mainContent) {
                        mainContent.innerHTML = this.render();
                    }
                    showToast('Itinerary ready!', 'success');
                    window.scrollTo(0, 0);
                }, 1500);
            });
        }
    }
}
