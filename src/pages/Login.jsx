import { useState } from 'react';
import { useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const { login } = useAuth();
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            navigate("/dashboard");
        }
    }, [user]);

    function handleSubmit(e) {
        e.preventDefault();

        if (!email || !password) return;

        const userData = {
            email,
            role: email === "admin@example.com" ? "admin" : "user",
        };

        login(userData);
        navigate('/dashboard');
    }

    return (
        <div className='login-container'>
            <h2>Login</h2>

            <form onSubmit={handleSubmit}>
                <input type="text" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />

                <input type="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} />

                <button type='submit'>Login</button>
            </form>
        </div>
    );
}

export default Login;