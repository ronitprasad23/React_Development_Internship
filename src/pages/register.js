import { useState } from "react";
import { useNavigate } from "react-router-dom";

//Register Page Component//
function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Handle registration form submission
    const handleRegister = async (e) => {
        e.preventDefault();
        // Save user data to localStorage
        localStorage.setItem("registeredUser", JSON.stringify(formData));
        alert("Registration successful! Please Login...");
        navigate('/');
    };

    return (
        <div className="container mt-5">
            <h3>Register</h3>
            <form onSubmit={handleRegister} className="col-md-5">
                <input
                    className="form-control mb-3"
                    name="name"
                    placeholder="Name"
                    onChange={handleChange}
                    required
                >
                </input>
                <input
                    className="form-control mb-3"
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                    required
                >
                </input>
                <input
                    className="form-control mb-3"
                    name="password"
                    type="password"
                    placeholder="Password"
                    onChange={handleChange}
                    required
                >
                </input>
                <button type="submit" className="btn btn-primary w-100">Register</button>
            </form>
        </div>
    );
}

export default Register;