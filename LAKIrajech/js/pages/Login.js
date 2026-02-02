// ==========================================
// LOGIN PAGE
// ==========================================

import { showToast } from '../utils/animations.js';

export class LoginPage {
    constructor(authManager) {
        this.authManager = authManager;
        this.currentStep = 'login'; // login, otp
        this.tempUser = null;
    }

    render() {
        return `
            <div class="login-page">
                <div class="login-container">
                    <div class="login-content">
                        <div class="login-header text-center fade-in-down">
                            <h1 class="text-gradient">Hidden Bharat</h1>
                            <p>Discover India's Underrated Destinations</p>
                        </div>

                        <div class="login-form-container card-glass fade-in-up">
                            <div id="login-form-content">
                                ${this.renderLoginForm()}
                            </div>
                        </div>

                        <div class="demo-section text-center fade-in-up" style="animation-delay: 0.2s;">
                            <p style="margin-bottom: 1rem; color: var(--dark-gray);">
                                Quick Demo Access:
                            </p>
                            <div class="demo-buttons flex-center" style="gap: 1rem; flex-wrap: wrap;">
                                <button class="btn btn-secondary" onclick="window.loginAsDemo('user')">
                                    👤 Login as Demo User
                                </button>
                                <button class="btn btn-primary" onclick="window.loginAsDemo('admin')">
                                    👑 Login as Demo Admin
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>
                .login-page {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: linear-gradient(135deg, rgba(255,107,53,0.1) 0%, rgba(0,78,137,0.1) 100%);
                    padding: 2rem 1rem;
                }

                .login-container {
                    width: 100%;
                    max-width: 500px;
                }

                .login-header {
                    margin-bottom: 2rem;
                }

                .login-header h1 {
                    margin-bottom: 0.5rem;
                }

                .login-form-container {
                    padding: 2.5rem;
                    margin-bottom: 2rem;
                }

                .demo-section {
                    background: white;
                    padding: 1.5rem;
                    border-radius: var(--radius-xl);
                }

                .demo-buttons button {
                    min-width: 200px;
                }

                @media (max-width: 640px) {
                    .login-form-container {
                        padding: 1.5rem;
                    }

                    .demo-buttons {
                        flex-direction: column;
                    }

                    .demo-buttons button {
                        width: 100%;
                    }
                }
            </style>
        `;
    }

    renderLoginForm() {
        return `
            <h2 class="text-center" style="margin-bottom: 1.5rem;">Welcome Back</h2>
            
            <form id="login-form" onsubmit="return false;">
                <div class="form-group">
                    <label class="form-label">Username</label>
                    <input 
                        type="text" 
                        id="username-input" 
                        class="form-input" 
                        placeholder="Enter username"
                        required
                    />
                </div>

                <div class="form-group">
                    <label class="form-label">Password</label>
                    <input 
                        type="password" 
                        id="password-input" 
                        class="form-input" 
                        placeholder="Enter password"
                        required
                    />
                </div>

                <button type="submit" class="btn btn-primary" style="width: 100%;">
                    Login
                </button>
            </form>

            <div class="credentials-hint" style="margin-top: 1.5rem; padding: 1rem; background: rgba(255,165,0,0.1); border-radius: var(--radius-md); font-size: 0.875rem;">
                <strong>Demo Credentials:</strong><br>
                User: lakisha / laki1234<br>
                Admin: joel / joel1234
            </div>
        `;
    }

    renderOTPForm() {
        return `
            <h2 class="text-center" style="margin-bottom: 1rem;">Enter OTP</h2>
            <div class="otp-notice" style="background: rgba(255,165,0,0.1); padding: 1rem; border-radius: var(--radius-md); margin-bottom: 1.5rem; font-size: 0.875rem;">
                <strong>⚠️ Educational Demonstration:</strong><br>
                OTP is simulated for academic demonstration purposes.<br>
                <strong>OTP Code: 123456</strong>
            </div>

            <form id="otp-form" onsubmit="return false;">
                <div class="form-group">
                    <label class="form-label">Enter 6-Digit OTP</label>
                    <input 
                        type="text" 
                        id="otp-input" 
                        class="form-input" 
                        placeholder="123456"
                        maxlength="6"
                        required
                        style="font-size: 1.5rem; text-align: center; letter-spacing: 0.5rem;"
                    />
                </div>

                <div class="flex" style="gap: 1rem;">
                    <button type="button" class="btn btn-outline" style="flex: 1;" onclick="window.backToLogin()">
                        Back
                    </button>
                    <button type="submit" class="btn btn-primary" style="flex: 1;">
                        Verify OTP
                    </button>
                </div>
            </form>
        `;
    }

    init() {
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Global functions for demo login and OTP handling
        window.loginAsDemo = (role) => {
            const credentials = role === 'admin'
                ? { username: 'joel', password: 'joel1234' }
                : { username: 'lakisha', password: 'laki1234' };

            document.getElementById('username-input').value = credentials.username;
            document.getElementById('password-input').value = credentials.password;
            this.handleLogin({ preventDefault: () => { } });
        };

        window.backToLogin = () => {
            this.currentStep = 'login';
            document.getElementById('login-form-content').innerHTML = this.renderLoginForm();
            this.init();
        };
    }

    handleLogin(e) {
        e.preventDefault();

        const username = document.getElementById('username-input').value;
        const password = document.getElementById('password-input').value;

        const result = this.authManager.login(username, password);

        if (result.success && result.requiresOTP) {
            this.tempUser = result.tempUser;
            this.showOTPForm();
        } else {
            showToast(result.message || 'Login failed', 'error');
        }
    }

    showOTPForm() {
        this.currentStep = 'otp';
        document.getElementById('login-form-content').innerHTML = this.renderOTPForm();

        const otpForm = document.getElementById('otp-form');
        if (otpForm) {
            otpForm.addEventListener('submit', (e) => this.handleOTP(e));
        }

        // Auto-focus OTP input
        const otpInput = document.getElementById('otp-input');
        if (otpInput) {
            otpInput.focus();
        }
    }

    handleOTP(e) {
        e.preventDefault();

        const otp = document.getElementById('otp-input').value;
        const result = this.authManager.verifyOTP(otp, this.tempUser);

        if (result.success) {
            showToast(result.message, 'success');
            setTimeout(() => {
                window.location.hash = '#/';
            }, 500);
        } else {
            showToast(result.message, 'error');
        }
    }
}
