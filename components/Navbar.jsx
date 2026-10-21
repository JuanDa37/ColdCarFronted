
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
    const pathname = usePathname();
    const [menuAbierto, setMenuAbierto] = useState(false);

    const links = [
        { name: "Inicio", href: "/", icon: "bx-home-alt-2" },
        { name: "Nosotros", href: "#about", icon: "bx-info-circle" },
        { name: "Servicios", href: "#services", icon: "bx-store" },
        { name: "Marcas", href: "#brands", icon: "bx-car" },
        { name: "Contacto", href: "#contact", icon: "bx-envelope" },
    ];

    // Cerrar el menú al cambiar de página
    useEffect(() => {
        setMenuAbierto(false);
    }, [pathname]);

    // Evitar que el menú quede abierto al pasar a escritorio
    useEffect(() => {
        const media = window.matchMedia("(min-width: 768px)");

        const cerrarMenu = (event) => {
            if (event.matches) {
                setMenuAbierto(false);
            }
        };

        media.addEventListener("change", cerrarMenu);

        return () => media.removeEventListener("change", cerrarMenu);
    }, []);

    // Cerrar el menú con Escape
    useEffect(() => {
        const manejarTeclado = (event) => {
            if (event.key === "Escape") {
                setMenuAbierto(false);
            }
        };

        window.addEventListener("keydown", manejarTeclado);

        return () => window.removeEventListener("keydown", manejarTeclado);
    }, []);

    const esActivo = (href) => pathname === href;

    const linkClase = (href) =>
        `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition duration-200 ${
            esActivo(href)
                ? "bg-blue-500/10 text-blue-400"
                : "text-slate-300 hover:bg-white/5 hover:text-white"
        }`;

    return (
        <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/95 text-white shadow-lg shadow-black/10 backdrop-blur-xl">

            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

                {/* Logo */}
                <Link
                    href="/"
                    aria-label="ColdCar, ir al inicio"
                    className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
                >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/20 transition duration-300 group-hover:bg-blue-500 sm:h-12 sm:w-12">
                        <i className="bxr bxs-toy-car text-2xl text-white sm:text-3xl"></i>
                    </div>

                    <div className="min-w-0">
                        <h1 className="flex text-xl font-extrabold tracking-tight sm:text-2xl">
                            Cold<span className="text-blue-500">Car</span>
                        </h1>

                        <span className="block text-[8px] font-medium tracking-[0.13em] text-slate-400 sm:text-[10px] sm:tracking-[0.2em]">
                            REPARACIÓN AUTOMOTRIZ
                        </span>
                    </div>
                </Link>

                {/* Navegación de escritorio */}
                <div className="hidden items-center gap-2 md:flex">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            aria-current={esActivo(link.href) ? "page" : undefined}
                            className={`relative rounded-lg px-4 py-2.5 text-sm font-semibold transition duration-200 ${
                                esActivo(link.href)
                                    ? "bg-blue-500/10 text-blue-400"
                                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                            }`}
                        >
                            {link.name}

                            {esActivo(link.href) && (
                                <span className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-blue-500" />
                            )}
                        </Link>
                    ))}

                    <Link
                        href="/ingreso"
                        className={`ml-2 flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition duration-200 hover:-translate-y-0.5 ${
                            esActivo("/ingreso")
                                ? "bg-blue-700 text-white"
                                : "bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-500"
                        }`}
                    >
                        <i className="bxr bx-log-in-circle text-lg" />
                        Ingresar
                    </Link>
                </div>

                {/* Botón del menú móvil */}
                <button
                    type="button"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 text-slate-200 transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 md:hidden"
                    aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
                    aria-expanded={menuAbierto}
                    aria-controls="menu-movil"
                    onClick={() => setMenuAbierto(!menuAbierto)}
                >
                    <i
                        className={`bxr ${
                            menuAbierto ? "bx-x" : "bx-menu"
                        } text-2xl`}
                    />
                </button>
            </div>

            {/* Menú desplegable móvil */}
            <div
                id="menu-movil"
                aria-hidden={!menuAbierto}
                className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-in-out md:hidden ${
                    menuAbierto
                        ? "visible grid-rows-[1fr] opacity-100"
                        : "invisible grid-rows-[0fr] opacity-0"
                }`}
            >
                <div className="min-h-0">
                    <div className="border-t border-white/10 px-4 pb-5 pt-3 sm:px-6">
                        <ul className="flex flex-col gap-1">
                            {links.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        tabIndex={menuAbierto ? 0 : -1}
                                        aria-current={
                                            esActivo(link.href)
                                                ? "page"
                                                : undefined
                                        }
                                        className={linkClase(link.href)}
                                    >
                                        <i className={`bxr ${link.icon} text-xl`} />
                                        <span>{link.name}</span>

                                        {esActivo(link.href) && (
                                            <span className="ml-auto h-2 w-2 rounded-full bg-blue-500" />
                                        )}
                                    </Link>
                                </li>
                            ))}

                            <li className="pt-2">
                                <Link
                                    href="/ingreso"
                                    tabIndex={menuAbierto ? 0 : -1}
                                    className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 active:scale-[0.98]"
                                >
                                    <i className="bxr bx-log-in-circle text-xl" />
                                    Ingresar al sistema
                                </Link>
                            </li>
                        </ul>

                        <p className="mt-4 text-center text-xs text-slate-500">
                            ColdCar · Reparación automotriz
                        </p>
                    </div>
                </div>
            </div>
        </nav>
    );
}