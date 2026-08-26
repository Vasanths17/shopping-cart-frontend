import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axiosConfig';

const Dashboard = () => {
    const { logout } = useContext(AuthContext);

    const testSecureEndpoint = async () => {
        try {
            const response = await api.get('/demo');
            alert("Success! Backend says: " + response.data);
        } catch (error) {
            alert("Failed to access secure endpoint.");
            console.error(error);
        }
    };

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#f4f7f6', padding: '40px 20px' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                
                {/* Header Section */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                    <h1 style={{ color: '#1a1a1a', margin: 0, fontSize: '28px' }}>My Account</h1>
                    <button onClick={logout} style={{ padding: '10px 20px', backgroundColor: 'transparent', color: '#ef4444', border: '1px solid #ef4444', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', fontSize: '14px' }}>
                        Sign Out
                    </button>
                </div>

                {/* Dashboard Card */}
                <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', textAlign: 'center' }}>
                    
                    <div style={{ width: '60px', height: '60px', backgroundColor: '#e0e7ff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto' }}>
                        <span style={{ fontSize: '24px' }}>🛡️</span>
                    </div>
                    
                    <h2 style={{ color: '#1a1a1a', marginBottom: '10px', fontSize: '24px' }}>Secure Dashboard</h2>
                    <p style={{ color: '#666', fontSize: '16px', marginBottom: '30px', maxWidth: '400px', margin: '0 auto 30px auto' }}>
                        Your JWT token is safely stored in the browser's local storage. You now have secure access to the application.
                    </p>
                    
                    <button onClick={testSecureEndpoint} style={{ padding: '14px 28px', backgroundColor: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '15px' }}>
                        Test Secure API Connection
                    </button>
                </div>
                
            </div>
        </div>
    );
};

export default Dashboard;