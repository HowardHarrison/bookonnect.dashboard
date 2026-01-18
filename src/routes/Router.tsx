import { Navigate, Outlet, Route, Routes } from "react-router-dom"
import { LogIn } from "../pages/auth/LogIn"
import { AdminLayout } from "../layouts/AdminLayout";
import { UserManagement } from "../pages/user_management/UserManagement";

export const Router = () => {
    const AdminProtectedRoute = () => {
        //const adminToken = useSelector((state: RootState) => state.);
        const adminToken = true;

        if (!adminToken) {
            return <Navigate to="/admin/sign-in" replace />;
        }

        return <Outlet />; // Renders nested routes (Dashboard, etc.)
    };
    return (
        <>
            <Routes>
                {/* Login Form */}
                <Route path='/log-in' element={<LogIn />} />
                {/* Dashboard */}
                <Route element={<AdminProtectedRoute />}>
                    <Route path="/admin/" element={<AdminLayout />}>
                        <Route index element={<Navigate to="dashboard" replace />} />
                        <Route path="user-management" element={<UserManagement />} />
                    </Route>
                </Route>
            </Routes>
        </>
    )
}