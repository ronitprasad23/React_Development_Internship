import { createContext, useState } from "react";

// Create the AuthContext to be used by components
const AuthContext = createContext(null);

//AuthProvider Component//
export const AuthProvider = ({ children }) => {
  // Initialize user state from localStorage to persist login across refreshes
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  //Login Function//
  const login = (email, password) => {
    const storedUser = JSON.parse(localStorage.getItem("registeredUser"));
    if (
      storedUser &&
      storedUser.email === email &&
      storedUser.password === password
    ) {
      setUser(storedUser);
      localStorage.setItem("user", JSON.stringify(storedUser));
      return true;
    }
    return false;
  };

  //Logout Function//
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
