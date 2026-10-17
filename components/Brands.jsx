const marcas = [
    {
        nombre: "Ford",
        imagen: "/images/ford-logo.png",
    },
    {
        nombre: "Geely",
        imagen: "/images/geely-logo.png",
    },
    {
        nombre: "Audi",
        imagen: "/images/logo-audi.jpg",
    },
    {
        nombre: "Chevrolet",
        imagen: "/images/logo-chebrolet.jpg",
    },
    {
        nombre: "Kia",
        imagen: "/images/logo-kia.jpg",
    },
    {
        nombre: "Mazda",
        imagen: "/images/logo-mazda.jpg",
    },
    {
        nombre: "Volkswagen",
        imagen: "/images/logo-volksvawen2.jpg",
    },
    {
        nombre: "Volvo",
        imagen: "/images/logo-volvo.jpg",
    },
];

export default function Brands() {
    return (
        <section
            id="brands"
            className="relative isolate overflow-hidden bg-slate-950 px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8"
        >
            {/* Decoración de fondo */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-32 top-10 -z-10 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"
            />

            <div className="mx-auto max-w-7xl">

                {/* Encabezado */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-400 sm:text-sm">
                        <i className="bxr bxs-car-mechanic text-lg" />
                        Experiencia automotriz
                    </span>

                    <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                        Marcas que{" "}
                        <span className="text-blue-500">atendemos</span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
                        Trabajamos con vehículos de diferentes fabricantes
                        para ofrecer soluciones de mantenimiento,
                        diagnóstico y reparación según las necesidades
                        de cada automóvil.
                    </p>

                    <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-blue-500" />
                </div>

                {/* Tarjetas de marcas */}
                <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4">
                    {marcas.map((marca, index) => (
                        <article
                            key={marca.nombre}
                            className="group relative flex min-h-40 flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 p-5 transition duration-300 hover:-translate-y-1.5 hover:border-blue-500/40 hover:bg-slate-900 hover:shadow-xl hover:shadow-blue-950/30 sm:min-h-48 sm:p-7"
                        >
                            {/* Brillo decorativo */}
                            <div
                                aria-hidden="true"
                                className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/0 to-transparent transition duration-300 group-hover:via-blue-500/70"
                            />

                            {/* Logo */}
                            <div className="flex h-20 w-full items-center justify-center sm:h-24">
                                <img
                                    src={marca.imagen}
                                    alt={`Logo de ${marca.nombre}`}
                                    loading={index < 4 ? "eager" : "lazy"}
                                    className="h-full w-full max-w-36 object-contain transition duration-300 group-hover:scale-110"
                                />
                            </div>

                            {/* Nombre */}
                            <h3 className="mt-4 text-sm font-bold tracking-wide text-slate-300 transition duration-300 group-hover:text-blue-400 sm:text-base">
                                {marca.nombre}
                            </h3>

                            {/* Indicador */}
                            <span className="mt-3 h-1 w-6 rounded-full bg-blue-500/40 transition-all duration-300 group-hover:w-12 group-hover:bg-blue-500" />
                        </article>
                    ))}
                </div>

                {/* Mensaje final */}
                <div className="mt-12 flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-gradient-to-r from-slate-900 to-blue-950/50 px-5 py-7 text-center sm:flex-row sm:gap-4 sm:px-8">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10">
                        <i className="bxr bxs-shield-check text-2xl text-blue-400" />
                    </div>

                    <div>
                        <h3 className="font-bold text-white">
                            Atención para diferentes marcas
                        </h3>

                        <p className="mt-1 text-sm leading-6 text-slate-400">
                            Consulta nuestros servicios y encuentra
                            la solución que necesita tu vehículo.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
}