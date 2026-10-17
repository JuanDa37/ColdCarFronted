export default function AboutUs() {
    const valores = [
        {
            icon: "bxs-shield-check",
            titulo: "Confianza",
            descripcion:
                "Trabajamos con transparencia y responsabilidad en cada servicio que realizamos.",
        },
        {
            icon: "bxs-award",
            titulo: "Calidad",
            descripcion:
                "Buscamos soluciones confiables mediante buenas prácticas y atención al detalle.",
        },
        {
            icon: "bxs-heart",
            titulo: "Compromiso",
            descripcion:
                "Nos esforzamos por brindar una atención cercana y una experiencia satisfactoria.",
        },
    ];

    const estadisticas = [
        { numero: "4", texto: "Años de experiencia" },
        { numero: "+3000", texto: "Clientes satisfechos" },
        { numero: "20", texto: "Mecánicos expertos" },
        { numero: "12", texto: "Marcas atendidas" },
    ];

    return (
        <section
            id="nosotros"
            className="relative isolate overflow-hidden bg-slate-950 px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8"
        >
            {/* Decoración del fondo */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-32 top-20 -z-10 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-32 bottom-20 -z-10 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl"
            />

            <div className="mx-auto max-w-7xl">

                {/* Encabezado */}
                <div className="mx-auto mb-16 max-w-3xl text-center">
                    <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-400 sm:text-sm">
                        <i className="bxr bxs-toy-car text-lg" />
                        Conoce ColdCar
                    </span>

                    <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                        Sobre{" "}
                        <span className="text-blue-500">nosotros</span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
                        Somos un equipo comprometido con el cuidado de tu
                        vehículo. Trabajamos para ofrecer soluciones
                        automotrices confiables, atención profesional y
                        un servicio en el que puedas confiar.
                    </p>

                    <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-blue-500" />
                </div>

                {/* Misión y visión */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                    <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 p-7 transition duration-300 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-950/20 sm:p-9">
                        <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-blue-500/5 transition duration-300 group-hover:bg-blue-500/10" />

                        <div className="relative">
                            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10">
                                <i className="bxr bxs-bullseye text-3xl text-blue-400" />
                            </div>

                            <h2 className="mb-4 text-2xl font-bold">
                                Nuestra{" "}
                                <span className="text-blue-400">misión</span>
                            </h2>

                            <p className="text-sm leading-8 text-slate-400 sm:text-base">
                                Proporcionar servicios automotrices
                                confiables y asequibles, mediante una
                                atención responsable, soluciones de calidad
                                y un compromiso permanente con la
                                satisfacción de nuestros clientes.
                            </p>

                            <div className="mt-7 h-1 w-12 rounded-full bg-blue-500 transition-all duration-300 group-hover:w-20" />
                        </div>
                    </article>

                    <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 p-7 transition duration-300 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-950/20 sm:p-9">
                        <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-blue-500/5 transition duration-300 group-hover:bg-blue-500/10" />

                        <div className="relative">
                            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10">
                                <i className="bxr bxs-trophy text-3xl text-blue-400" />
                            </div>

                            <h2 className="mb-4 text-2xl font-bold">
                                Nuestra{" "}
                                <span className="text-blue-400">visión</span>
                            </h2>

                            <p className="text-sm leading-8 text-slate-400 sm:text-base">
                                Ser un taller automotriz reconocido por
                                su integridad, calidad de servicio y
                                compromiso con los clientes, creciendo
                                continuamente y adaptándonos a las
                                necesidades del sector.
                            </p>

                            <div className="mt-7 h-1 w-12 rounded-full bg-blue-500 transition-all duration-300 group-hover:w-20" />
                        </div>
                    </article>

                </div>

                {/* Valores */}
                <div className="mt-20">
                    <div className="mb-10 text-center">
                        <h2 className="text-2xl font-extrabold sm:text-3xl">
                            Lo que nos{" "}
                            <span className="text-blue-500">define</span>
                        </h2>

                        <p className="mt-3 text-sm text-slate-400 sm:text-base">
                            Los principios que orientan nuestro trabajo.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {valores.map((valor) => (
                            <article
                                key={valor.titulo}
                                className="group rounded-2xl border border-white/10 bg-slate-900/50 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-slate-900"
                            >
                                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 transition duration-300 group-hover:bg-blue-600">
                                    <i
                                        className={`bxr ${valor.icon} text-2xl text-blue-400 transition group-hover:text-white`}
                                        aria-hidden="true"
                                    />
                                </div>

                                <h3 className="mb-3 text-lg font-bold text-white">
                                    {valor.titulo}
                                </h3>

                                <p className="text-sm leading-7 text-slate-400">
                                    {valor.descripcion}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>

                {/* Estadísticas */}
                <div className="mt-20 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950/60 p-7 sm:p-10 lg:p-12">
                    <div className="mb-10 text-center">
                        <h2 className="text-2xl font-extrabold sm:text-3xl">
                            ColdCar en{" "}
                            <span className="text-blue-500">números</span>
                        </h2>

                        <p className="mt-3 text-sm text-slate-400">
                            Nuestra trayectoria y experiencia.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
                        {estadisticas.map((dato, index) => (
                            <div
                                key={dato.texto}
                                className={`text-center ${
                                    index > 0
                                        ? "lg:border-l lg:border-white/10"
                                        : ""
                                }`}
                            >
                                <p className="text-3xl font-extrabold tracking-tight text-blue-400 sm:text-4xl lg:text-5xl">
                                    {dato.numero}
                                    {index === 0 && "+"}
                                </p>

                                <p className="mx-auto mt-3 max-w-36 text-xs leading-6 text-slate-400 sm:text-sm">
                                    {dato.texto}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Cierre */}
                <div className="mt-16 text-center">
                    <h2 className="text-2xl font-extrabold sm:text-3xl">
                        Tu vehículo merece el mejor cuidado.
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                        En ColdCar estamos preparados para ayudarte
                        a encontrar soluciones para tus necesidades
                        automotrices.
                    </p>

                    <a
                        href="/ingreso"
                        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/30 sm:w-auto"
                    >
                        Conoce nuestro sistema
                        <i className="bxr bx-right-arrow-alt text-xl" />
                    </a>
                </div>

            </div>
        </section>
    );
}