import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

const AdminProtectedRoute = () => {
    const { admin } = useSelector((state) => state.auth);
    return admin && admin.role === 'admin' ? <Outlet /> : <Navigate to="/login" replace />;
};

export default AdminProtectedRoute;
