import { createContext, useContext, useEffect, useState } from "react";
import { fetchUser, login, logout } from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        fetchUser()
            .then(setUser)
            .catch(() => setUser(null));
    }, []);

    const loginUser = async (formData) => {
        await login(formData);
        const userData = await fetchUser();
        setUser(userData);
    };

    const logoutUser = async () => {
        await logout();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loginUser, logoutUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
