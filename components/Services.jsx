"use client";

const servicios = [
    {
        icon: "bxs-spanner",
        titulo: "Reparación de vehículos",
        descripcion:
            "Solucionamos fallas mecánicas con atención especializada para recuperar el funcionamiento de tu vehículo.",
        numero: "01",
    },
    {
        icon: "bxs-cog",
        titulo: "Mantenimiento preventivo",
        descripcion:
            "Realizamos revisiones periódicas para prevenir averías y ayudarte a conservar tu vehículo en buenas condiciones.",
        numero: "02",
    },
    {
        icon: "bxs-analyze",
        titulo: "Diagnóstico con scanner",
        descripcion:
            "Identificamos fallas electrónicas y mecánicas mediante herramientas de diagnóstico automotriz.",
        numero: "03",
    },
    {
        icon: "bxs-car-mechanic",
        titulo: "Frenos y suspensión",
        descripcion:
            "Revisamos los sistemas de frenado y suspensión para contribuir a una conducción segura y estable.",
        numero: "04",
    },
    {
        icon: "bxs-shield-circle",
        titulo: "Llantas y balanceo",
        descripcion:
            "Te ayudamos a mantener un rodamiento uniforme mediante servicios de revisión, cambio de llantas y balanceo.",
        numero: "05",
    },
    {
        icon: "bxs-user",
        titulo: "Asesoría profesional",
        descripcion:
            "Recibe orientación sobre el estado de tu vehículo y las reparaciones recomendadas según sus necesidades.",
        numero: "06",
    },
];

export default function Services() {
    return (
        <section
            id="services"
            className="relative overflow-hidden bg-slate-950 px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8"
        >
            {/* Decoración del fondo */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"
            />

            <div className="relative mx-auto max-w-7xl">
                {/* Encabezado */}
                <div className="mx-auto mb-14 max-w-3xl text-center">
                    <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-400 sm:text-sm">
                        <span className="h-2 w-2 rounded-full bg-blue-500" />
                        Soluciones automotrices
                    </span>

                    <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                        Nuestros{" "}
                        <span className="text-blue-500">servicios</span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
                        En ColdCar trabajamos para mantener tu vehículo
                        en óptimas condiciones, con soluciones especializadas,
                        atención profesional y compromiso con tu tranquilidad.
                    </p>

                    <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-blue-500" />
                </div>

                {/* Tarjetas de servicios */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                    {servicios.map((servicio) => (
                        <article
                            key={servicio.numero}
                            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 p-6 transition duration-300 hover:-translate-y-1.5 hover:border-blue-500/50 hover:bg-slate-900 hover:shadow-xl hover:shadow-blue-950/30 sm:p-7"
                        >
                            {/* Número decorativo */}
                            <span
                                aria-hidden="true"
                                className="absolute right-5 top-4 text-5xl font-black text-white/[0.04] transition duration-300 group-hover:text-blue-500/10"
                            >
                                {servicio.numero}
                            </span>

                            {/* Icono */}
                            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 transition duration-300 group-hover:border-blue-500/40 group-hover:bg-blue-600 group-hover:shadow-lg group-hover:shadow-blue-600/20">
                                <i
                                    className={`bxr ${servicio.icon} text-3xl text-blue-400 transition duration-300 group-hover:text-white`}
                                    aria-hidden="true"
                                />
                            </div>

                            {/* Información */}
                            <h3 className="mb-3 text-xl font-bold tracking-tight text-white transition duration-300 group-hover:text-blue-400">
                                {servicio.titulo}
                            </h3>

                            <p className="text-sm leading-7 text-slate-400">
                                {servicio.descripcion}
                            </p>

                            {/* Detalle inferior */}
                            <div className="mt-6 flex items-center gap-2">
                                <span className="h-1 w-8 rounded-full bg-blue-500 transition-all duration-300 group-hover:w-14" />
                                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    ColdCar
                                </span>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Cierre de la sección */}
                <div className="mt-14 rounded-2xl border border-white/10 bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950/60 p-6 text-center sm:p-9">
                    <h3 className="text-xl font-bold sm:text-2xl">
                        ¿Tu vehículo necesita atención?
                    </h3>

                    <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                        Estamos aquí para ayudarte a encontrar la solución
                        que necesitas.
                    </p>

                    <a
                        href="/ingreso"
                        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/30 active:translate-y-0 sm:w-auto"
                    >
                        <i className="bxr bx-log-in-circle text-xl" />
                        Ingresar al sistema
                        <i className="bxr bx-right-arrow-alt text-xl" />
                    </a>
                </div>
            </div>
        </section>
    );
}