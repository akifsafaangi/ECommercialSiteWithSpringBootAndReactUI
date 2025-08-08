import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [form, setForm] = useState({ username: "", password: "" });
    const { loginUser } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            loginUser(form);
            navigate("/products");
        } catch (err) {
            alert("Giriş başarısız!");
            console.error(err);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-lg">
                <h2 className="text-2xl mb-4">Giriş Yap</h2>
                <input
                    type="text"
                    placeholder="Kullanıcı Adı"
                    className="border p-2 mb-2 w-full"
                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                />
                <input
                    type="password"
                    placeholder="Şifre"
                    className="border p-2 mb-2 w-full"
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
                <button className="bg-blue-500 text-white px-4 py-2 w-full">Giriş Yap</button>
            </form>
        </div>
    );
}
