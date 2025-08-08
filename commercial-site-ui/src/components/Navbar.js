import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
    const { user, logout } = useAuth();

    console.log("Navbar User:", user);

    return (
        <nav className="flex justify-between p-4 bg-blue-500 text-white">
            <Link to="/products" className="text-lg font-bold">Ürünler</Link>
            <div>
                <Link to="/cart" className="mr-4">Sepet</Link>
                {user ? (
                    <>
                        <span className="mr-4">Hoşgeldin, {user.username}!</span>
                        <Link to="/orders" className="mr-4">Siparişler</Link>
                        <button onClick={logout} className="bg-red-500 px-3 py-1 rounded">Çıkış Yap</button>
                    </>
                ) : (
                    <>
                        <Link to="/auth/login" className="mr-4">Giriş</Link>
                        <Link to="/auth/register" className="bg-green-500 px-3 py-1 rounded">Kayıt Ol</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
