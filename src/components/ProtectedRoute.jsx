import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
    const { token } = useContext(AuthContext);

    // If there is no token, redirect them to the login page
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // If they have a token, let them see the protected page
    return children;
};

export default ProtectedRoute;