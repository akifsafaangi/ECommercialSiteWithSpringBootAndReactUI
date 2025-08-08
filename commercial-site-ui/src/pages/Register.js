import { useState } from "react";
import { register } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const [form, setForm] = useState({ username: "", password: "" });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register(form);
            alert("Kayıt başarılı! Giriş yapabilirsiniz.");
            navigate("/login");
        } catch (err) {
            alert("Kayıt başarısız!");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-lg">
                <h2 className="text-2xl mb-4">Kayıt Ol</h2>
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
                <button className="bg-green-500 text-white px-4 py-2 w-full">Kayıt Ol</button>
            </form>
        </div>
    );
}
