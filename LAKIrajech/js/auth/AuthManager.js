// ==========================================
// AUTHENTICATION MANAGER
// Handles login, logout, and user sessions
// ==========================================

export class AuthManager {
    constructor() {
        this.currentUser = this.loadUser();
        this.listeners = [];
    }

    // Demo credentials
    static DEMO_USERS = [
        {
            username: 'lakisha',
            password: 'laki1234',
            role: 'user',
            name: 'Lakisha',
            email: 'lakisha@hiddenbharat.com'
        },
        {
            username: 'joel',
            password: 'joel1234',
            role: 'admin',
            name: 'Joel',
            email: 'joel@hiddenbharat.com'
        },
        {
            username: 'owner1',
            password: 'owner123',
            role: 'owner',
            name: 'Resort Owner',
            email: 'owner@hiddenbharat.com'
        }
    ];

    static OTP_CODE = '123456';

    login(username, password) {
        const user = AuthManager.DEMO_USERS.find(
            u => u.username === username && u.password === password
        );

        if (user) {
            return {
                success: true,
                requiresOTP: true,
                tempUser: { ...user }
            };
        }

        return {
            success: false,
            message: 'Invalid username or password'
        };
    }

    verifyOTP(otp, tempUser) {
        if (otp === AuthManager.OTP_CODE) {
            this.currentUser = tempUser;
            this.saveUser(tempUser);
            this.notifyListeners();
            return {
                success: true,
                message: 'Login successful!'
            };
        }

        return {
            success: false,
            message: 'Invalid OTP code'
        };
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('hiddenBharatUser');
        this.notifyListeners();
    }

    isAuthenticated() {
        return this.currentUser !== null;
    }

    getCurrentUser() {
        return this.currentUser;
    }

    hasRole(role) {
        return this.currentUser && this.currentUser.role === role;
    }

    isAdmin() {
        return this.hasRole('admin');
    }

    isOwner() {
        return this.hasRole('owner');
    }

    saveUser(user) {
        localStorage.setItem('hiddenBharatUser', JSON.stringify(user));
    }

    loadUser() {
        const userStr = localStorage.getItem('hiddenBharatUser');
        return userStr ? JSON.parse(userStr) : null;
    }

    onAuthChange(callback) {
        this.listeners.push(callback);
    }

    notifyListeners() {
        this.listeners.forEach(callback => callback(this.currentUser));
    }
}
