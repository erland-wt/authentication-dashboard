import { useAuth } from '../auth/AuthContext';

function Dashboard() {
    const { user, logout } = useAuth();

    return (
        <div className='dashboard-container'>
            <h2>Dashboard</h2>
            <p>Welcome, {user.email}</p>

            {user.role === 'admin' && (
                <p className='admin-p' style={{ color: "red"}}>Admin Access</p>
            )}

            <button onClick={logout}>Logout</button>
        </div>
    );
}

export default Dashboard;