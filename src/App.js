import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from "./components/navbar";
import Login from "./pages/login";
import Register from "./pages/register";
import Accounts from "./pages/accounts";
import { AuthProvider } from "./context/AuthContext";

//Main Application Component//
function App() {
  return (
    // Wrap the application in AuthProvider to make authentication state available globally
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Login />}></Route>
          <Route path="/register" element={<Register />}></Route>
          <Route path="/accounts" element={<Accounts />}></Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;