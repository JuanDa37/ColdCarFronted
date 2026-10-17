import Link from "next/link";

export default function Footer() {
    const anioActual = new Date().getFullYear();

    return (
        <footer id="contact" className="relative overflow-hidden border-t border-white/10 bg-slate-950 text-white">

            {/* Decoración superior */}
            <div
                aria-hidden="true"
                className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-blue-500/60 to-transparent"
            />

            <div className="mx-auto max-w-7xl px-4 pb-6 pt-14 sm:px-6 sm:pt-16 lg:px-8">

                {/* Información principal */}
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">

                    {/* Marca */}
                    <div>
                        <Link
                            href="/"
                            aria-label="ColdCar, ir al inicio"
                            className="mb-5 inline-flex items-center gap-3"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/20">
                                <i className="bxr bxs-toy-car text-3xl text-white" />
                            </div>

                            <div>
                                <h2 className="text-2xl font-extrabold tracking-tight">
                                    Cold<span className="text-blue-500">Car</span>
                                </h2>

                                <p className="text-[9px] font-semibold tracking-[0.2em] text-slate-400">
                                    REPARACIÓN AUTOMOTRIZ
                                </p>
                            </div>
                        </Link>

                        <p className="max-w-xs text-sm leading-7 text-slate-400">
                            Soluciones automotrices con compromiso,
                            atención profesional y dedicación al cuidado
                            de tu vehículo.
                        </p>

                        <div className="mt-5 flex items-center gap-2 text-sm text-slate-400">
                            <span className="h-2 w-2 rounded-full bg-blue-500" />
                            Tu vehículo, nuestra prioridad.
                        </div>
                    </div>

                    {/* Horarios */}
                    <div>
                        <h3 className="mb-5 text-lg font-bold">
                            Horarios de atención
                        </h3>

                        <ul className="space-y-4 text-sm text-slate-400">
                            <li className="flex items-start gap-3">
                                <i className="bxr bx-time-five mt-0.5 text-xl text-blue-500" />

                                <div>
                                    <p className="font-semibold text-slate-200">
                                        Lunes a viernes
                                    </p>
                                    <p>8:00 a. m. – 6:00 p. m.</p>
                                </div>
                            </li>

                            <li className="flex items-start gap-3">
                                <i className="bxr bx-calendar mt-0.5 text-xl text-blue-500" />

                                <div>
                                    <p className="font-semibold text-slate-200">
                                        Sábados
                                    </p>
                                    <p>9:00 a. m. – 4:00 p. m.</p>
                                </div>
                            </li>

                            <li className="flex items-start gap-3">
                                <i className="bxr bx-moon mt-0.5 text-xl text-blue-500" />

                                <div>
                                    <p className="font-semibold text-slate-200">
                                        Domingos
                                    </p>
                                    <p>Cerrado</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Contacto */}
                    <div>
                        <h3 className="mb-5 text-lg font-bold">
                            Contáctanos
                        </h3>

                        <ul className="space-y-5 text-sm text-slate-400">
                            <li className="flex items-start gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10">
                                    <i className="bxr bx-phone text-xl text-blue-400" />
                                </div>

                                <div>
                                    <p className="mb-1 font-semibold text-slate-200">
                                        Teléfono
                                    </p>
                                    <a
                                        href="tel:+1234567890"
                                        className="transition hover:text-blue-400"
                                    >
                                        +1 234 567 890
                                    </a>
                                </div>
                            </li>

                            <li className="flex items-start gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10">
                                    <i className="bxr bx-envelope text-xl text-blue-400" />
                                </div>

                                <div className="min-w-0">
                                    <p className="mb-1 font-semibold text-slate-200">
                                        Correo electrónico
                                    </p>
                                    <a
                                        href="mailto:ColdCar@gmail.com"
                                        className="break-all transition hover:text-blue-400"
                                    >
                                        ColdCar@gmail.com
                                    </a>
                                </div>
                            </li>

                            <li className="flex items-start gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10">
                                    <i className="bxr bx-map-pin text-xl text-blue-400" />
                                </div>

                                <div>
                                    <p className="mb-1 font-semibold text-slate-200">
                                        Ubicación
                                    </p>
                                    <p>
                                        Barrio San Francisco
                                    </p>
                                    <p>Bucaramanga, Santander</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Redes sociales */}
                    <div>
                        <h3 className="mb-5 text-lg font-bold">
                            Síguenos
                        </h3>

                        <p className="mb-5 text-sm leading-7 text-slate-400">
                            Conoce más sobre ColdCar y mantente al día
                            con nuestros servicios y novedades.
                        </p>

                        <div className="flex flex-wrap gap-3">

                            <a
                                href="https://www.facebook.com/ColdCar"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook de ColdCar"
                                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition duration-200 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-blue-600 hover:text-white"
                            >
                                <i className="bxl bxl-facebook text-2xl" />
                            </a>

                            <a
                                href="https://www.whatsapp.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="WhatsApp"
                                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition duration-200 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-blue-600 hover:text-white"
                            >
                                <i className="bxl bxl-whatsapp text-2xl" />
                            </a>

                            <a
                                href="https://www.instagram.com/ColdCar"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram de ColdCar"
                                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition duration-200 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-blue-600 hover:text-white"
                            >
                                <i className="bxl bxl-instagram text-2xl" />
                            </a>

                            <a
                                href="https://www.youtube.com/ColdCar"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="YouTube de ColdCar"
                                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition duration-200 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-blue-600 hover:text-white"
                            >
                                <i className="bxl bxl-youtube text-2xl" />
                            </a>

                        </div>

                        <Link
                            href="/ingreso"
                            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition hover:text-blue-300"
                        >
                            Acceder al sistema
                            <i className="bxr bx-right-arrow-alt text-xl" />
                        </Link>
                    </div>
                </div>

                {/* Separador */}
                <div className="my-10 h-px bg-white/10" />

                {/* Copyright */}
                <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
                    <p className="text-xs leading-6 text-slate-500 sm:text-sm">
                        © {anioActual} ColdCar. Todos los derechos reservados.
                    </p>

                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 transition hover:text-blue-400 sm:text-sm"
                    >
                        Hecho con dedicación
                        <i className="bxr bxs-heart text-blue-500" />
                    </Link>
                </div>

            </div>
        </footer>
    );
}