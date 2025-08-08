import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return <div>Yükleniyor...</div>;
    }

    return user ? children : <Navigate to="/auth/login" />;
};

export default ProtectedRoute;
