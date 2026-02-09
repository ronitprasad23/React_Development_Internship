import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

//Login Page Component//
function Login() {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Handle form submission
    const handleLLogin = (e) => {
        e.preventDefault();
        // Attempt login with provided credentials
        const success = login(email, password);
        if (success) {
            // Redirect to accounts page on success
            navigate('/accounts');
        } else {
            alert("Invalid credentials! Please try again...");
        }
    };

    return (
        <div className="container mt-5">
            <h3>Login</h3>
            <form onSubmit={handleLLogin} className="col-md-5">
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="form-control mb-3"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="form-control mb-3"
                />
                <button type="submit" className="btn btn-primary">Login</button>
            </form>
        </div>
    );
}

export default Login;