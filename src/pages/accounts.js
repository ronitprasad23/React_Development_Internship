import { useContext, useState } from "react";
import { Navigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

//Accounts Page Component//
function Accounts() {
    const { user, setUser } = useContext(AuthContext);
    const [editData, setEditData] = useState(user);
    if (!user) {
        return <Navigate to="/"></Navigate>
    }

    const handleChange = (e) => {
        setEditData({
            ...editData,
            [e.target.name]: e.target.value
        });
    };

    // Handle account details update
    const handleUpdate = (e) => {
        // Update localStorage and context state with new details
        localStorage.setItem("registeredUser", JSON.stringify(editData));
        localStorage.setItem("LoggedInUser", JSON.stringify(editData));
        setUser(editData);
        alert("Account details updated successfully!");
    }

    return (
        <div className="container mt-5">
            <h3>Account Details</h3>
            <div className="col-md-5">
                <input
                    className="form-control mb-3"
                    name="name"
                    placeholder="Name"
                    value={editData.name}
                    onChange={handleChange}
                ></input>
                <input
                    className="form-control mb-3"
                    name="email"
                    placeholder='Email'
                    value={editData.email}
                    onChange={handleChange}
                ></input>
                <button className="btn btn-warning w-100" onClick={handleUpdate}>
                    Update Account Details
                </button>
            </div>
        </div>
    );
}

export default Accounts;