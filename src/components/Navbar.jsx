import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

function Navbar() {
    const { user, logout } = useAuth();

    return (
        <nav >
            <Link to="/dashboard">Dashboard</Link>

            {user ? (
                <>
                    <span>Welcome, {user.email}</span>
                    <button onClick={logout}>Logout</button>
                </>
            ) : (
                <Link to="/login">Login</Link>
            )}
        </nav>  
    );
}

export default Navbar;