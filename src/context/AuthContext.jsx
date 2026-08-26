import { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// 1. Create the Context
export const AuthContext = createContext();

// 2. Create the Provider Component
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token') || null);
    const navigate = useNavigate();

    // 3. Keep user logged in if they refresh the page
    useEffect(() => {
        if (token) {
            setUser({ isAuthenticated: true });
        }
    }, [token]);

    // 4. Login function
    const login = (newToken) => {
        localStorage.setItem('token', newToken);
        setToken(newToken);
        setUser({ isAuthenticated: true });
        navigate('/dashboard'); // Send them to the protected page
    };

    // 5. Logout function
    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
        navigate('/login'); // Kick them back to login
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};