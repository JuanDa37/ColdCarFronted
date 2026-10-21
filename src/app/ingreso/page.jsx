
"use client";

import Link from "next/link";
import "./ingreso.css";

import {useState} from "react";
import {useRouter} from "next/navigation";

export default function Login() {

    const router = useRouter();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setCargando(true);

        try {
            const response = await fetch("http://localhost:8095/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                }),
            }
        );
        
        const datos = await response.json().catch(() => null);

        if (!response.ok){
            throw new Error(
                datos?.message || "Usuario o contraseña incorrectos"
            );
        }

        console.log("Respuesta del servidor:", datos);

        if(datos.role === "ADMIN"){
            router.push("/dashboard_admin");
        }else if (datos.role === "USER"){
            router.push("/dashboard_user");
        }else{
            setError("El rol recibido no está autorizado.");
        }
        
        
        } catch (error) {
            setError(
                error.message || "No se pudo conectar con el servidor."
            );
            
        }

        finally {
            setCargando(false);
        }

    }

    return (
        <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 px-4 py-10">

            <div className="w-full max-w-md">

                {/* Encabezado del sistema */}
                <div className="text-center mb-8">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-500/30">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="34"
                            height="34"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="white"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18a2.1 2.1 0 0 0 3 3l5.3-5.3a5 5 0 0 0 6.4-6.4L14 13l-3-3z" />
                        </svg>
                    </div>

                    <h1 className="text-3xl font-extrabold tracking-tight text-white">
                        ColdCar
                    </h1>

                    <p className="mt-2 text-sm text-slate-400">
                        Sistema de gestión de reparaciones
                    </p>
                </div>

                {/* Tarjeta de inicio de sesión */}
                <form className="rounded-2xl border border-white/20 bg-white p-8 shadow-2xl sm:p-10" onSubmit={handleSubmit}>

                    <div className="mb-8 text-center">
                        <h2 className="text-2xl font-bold text-slate-800">
                            ¡Bienvenido de nuevo!
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            Ingresa tus datos para continuar
                        </p>
                    </div>

                    {/* Usuario */}
                    <div className="mb-5">
                        <label
                            htmlFor="Usuario"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                            Usuario
                        </label>

                        <div className="flex items-center rounded-xl border border-slate-300 bg-slate-50 px-3 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                className="text-slate-400"
                            >
                                <circle cx="12" cy="8" r="4" />
                                <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                            </svg>

                            <input
                                id="Usuario"
                                name="username"
                                type="text"
                                placeholder="Ingresa tu usuario"
                                autoComplete="username"
                                required
                                className="h-12 w-full bg-transparent px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Contraseña */}
                    <div className="mb-6">
                        <label
                            htmlFor="Contrasena"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                            Contraseña
                        </label>

                        <div className="flex items-center rounded-xl border border-slate-300 bg-slate-50 px-3 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                className="text-slate-400"
                            >
                                <rect x="4" y="10" width="16" height="11" rx="2" />
                                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                            </svg>

                            <input
                                id="Contrasena"
                                name="password"
                                type="password"
                                placeholder="Ingresa tu contraseña"
                                autoComplete="current-password"
                                required
                                className="h-12 w-full bg-transparent px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    {error && (
                        <p 
                        
                        role="alert"
                        className="mb-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                        >
                            {error}
                        </p>
                    )}
                    
                    {/* Botón */}
                    <button
                        type="submit"
                        disabled={cargando}
                        className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-blue-600/30 focus:outline-none focus:ring-4 focus:ring-blue-500/30 active:translate-y-0"
                    >
                        {cargando ? "Verificando..." : "Ingresar al sistema"}
                        <span className="ml-2" aria-hidden="true">→</span>
                    </button>

                    {/* Registro */}
                    <p className="mt-7 text-center text-sm text-slate-500">
                        ¿Aún no tienes una cuenta?{" "}
                        <Link
                            href="/registro"
                            className="font-semibold text-blue-600 transition hover:text-blue-800 hover:underline"
                        >
                            Regístrate
                        </Link>
                    </p>

                </form>

                <p className="mt-6 text-center text-xs text-slate-500">
                    © {new Date().getFullYear()} ColdCar · Sistema de gestión
                </p>

            </div>
        </main>
    );
}
