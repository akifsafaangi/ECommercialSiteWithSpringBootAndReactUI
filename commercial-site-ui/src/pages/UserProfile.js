import { useAuth } from "../context/AuthContext";

const UserProfile = () => {
    const { user } = useAuth();

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold">
                {user ? `Merhaba, ${user}!` : "Yükleniyor..."}
            </h1>
        </div>
    );
};

export default UserProfile;
