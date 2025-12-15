import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import BookList from "./pages/BookList";
import BookDetails from "./pages/BookDetails";
import UserProfile from "./pages/UserProfile";
import AdminDashboard from "./pages/AdminDashboard";
import AdminManageBooks from "./pages/AdminManageBooks";
import AdminManageUsers from "./pages/AdminManageUsers";

const App = () => {
  const [user, setUser] = useState(null);

  const loadUser = () => {
    try {
      const stored = localStorage.getItem("user");
      if (stored) setUser(JSON.parse(stored));
      else setUser(null);
    } catch {
      setUser(null);
    }
  };

  useEffect(() => {
    loadUser();
    window.addEventListener("authChanged", loadUser);
    return () => window.removeEventListener("authChanged", loadUser);
  }, []);

  useEffect(() => {
    if (user?.token) axios.defaults.headers.common["Authorization"] = `Bearer ${user.token}`;
    else delete axios.defaults.headers.common["Authorization"];
  }, [user]);

  const ProtectedRoute = ({ user, role, children }) => {
    if (!user) return <Navigate to="/login" />;
    if (role && user.role !== role) return <Navigate to="/login" />;
    return children;
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar user={user} setUser={setUser} />
      <div className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/signup" element={<Signup setUser={setUser} />} />

          <Route path="/home" element={
            <ProtectedRoute user={user} role="user"><Home /></ProtectedRoute>
          } />
          <Route path="/books" element={
            <ProtectedRoute user={user} role="user"><BookList /></ProtectedRoute>
          } />
          <Route path="/books/:id" element={
            <ProtectedRoute user={user} role="user"><BookDetails /></ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute user={user} role="user"><UserProfile /></ProtectedRoute>
          } />

          <Route path="/admin/dashboard" element={
            <ProtectedRoute user={user} role="admin"><AdminDashboard /></ProtectedRoute>
          } />
          <Route path="/admin/books" element={
            <ProtectedRoute user={user} role="admin"><AdminManageBooks /></ProtectedRoute>
          } />
          <Route path="/admin/users" element={
            <ProtectedRoute user={user} role="admin"><AdminManageUsers /></ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
