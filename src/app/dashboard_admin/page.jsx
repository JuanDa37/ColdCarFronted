export default function dashboard_admin(){
    return (
        <div>
            <div className="flex flex-row max-w-screen">
                <section className="p-4 h-screen">
                    <div>
                        <div className="logo flex flex-row items-center gap-2">
                            <i className="bx bx-car text-blue-400 text-5xl"></i>
                            <div>
                                <h2 className="font-bold text-2xl">Cold<span className="text-blue-400">Car</span></h2>
                                <p className="text-gray-500 text-xs">Taller Automotriz</p>
                            </div>
                        </div>
                        <div className="menu mt-8">
                            <ul>
                                <li className="flex flex-row items-center gap-4 p-2 px-4 hover:bg-blue-600 hover:text-white hover:rounded"><i className="bx bx-home"></i><p>Dashboard</p></li>
                                <li className="flex flex-row items-center gap-4 p-2 px-4 hover:bg-blue-600 hover:text-white hover:rounded"><i className="bx bx-repair"></i><p>Reparaciones</p></li>
                                <li className="flex flex-row items-center gap-4 p-2 px-4 hover:bg-blue-600 hover:text-white hover:rounded"><i className="bx bx-vehicle"></i><p>Vehiculos y Propietarios</p></li>
                                <li className="flex flex-row items-center gap-4 p-2 px-4 hover:bg-blue-600 hover:text-white hover:rounded"><i className="bx bx-inventory"></i><p>Inventario</p></li>
                                <li className="flex flex-row items-center gap-4 p-2 px-4 hover:bg-blue-600 hover:text-white hover:rounded"><i className="bx bx-payment"></i><p>Pagos e Ingresos</p></li>
                                <li className="flex flex-row items-center gap-4 p-2 px-4 hover:bg-blue-600 hover:text-white hover:rounded"><i className="bx bx-report"></i><p>Reportes</p></li>
                            </ul>
                        </div>
                        <div>
                            <i className="bx bx-settings"></i><p>Configuración</p>
                        </div>
                        <div>
                            <img></img>
                            <div>
                                <h2>Administrador</h2>
                                <p>admin@colcar.com</p>
                            </div>
                            <img></img>
                        </div>
                    </div>
                </section>
                <main className="bg-gray-200 text-gray-900 w-full">
                    <div className="Search bg-gray-50 flex p-4 items-center justify-between">
                        <div className="search-input">
                            <div className="bg-gray-50 px-2 py-1 border border-gray-300 focus:border-blue-500 w-full rounded-sm items-center flex gap-1">
                            <i className="bxs bx-search text-gray-500 mt-1"></i>
                            <input type="text" className="w-100 focus:outline-none" placeholder="Buscar por placa, propietario o vehículo ... "></input>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <i className="bxs bx-bell-ring mt-1 text-xl"></i>
                            <p className="text-gray-400">|</p>
                            <div className="flex items-center gap-1">
                                <i className="bxs bx-user-circle text-4xl"></i>
                                <h2 className="font text-sm">Administrador</h2>
                                <i className="bxs bx-chevron-down text-lg mt-1"></i>
                            </div>
                        </div>
                    </div>

                    <section className="p-4">

                    
                    <div className="main-content">
                        <h1 className="text-2xl font-bold">Dashboard</h1>
                        <p className="text-gray-600 text-sm">Resumen general del taller</p>
                    </div>

                    <div className="cards flex items-center justify-between gap-4 mt-8">
                        <div className="card_vehicles text-gray-900 bg-gray-50 rounded-sm p-4">
                            <i class="bxs bx-car"></i>
                            <div>
                                <p>Vehículos en el taller</p>
                                <h2>---</h2>
                                <p>2 vs. ayer</p>
                            </div>
                        </div>
                        <div className="card_repairs text-gray-900 bg-gray-50 rounded-sm p-4">
                            <i class="bxs bx-spanner"></i>
                            <div>
                                <p>Reparaciones pendientes</p>
                                <h2>---</h2>
                                <p>1 vs. ayer</p>
                            </div>
                        </div>
                        <div className="card_success text-gray-900 bg-gray-50 rounded-sm p-4">
                            <i class="bxs bx-check"></i>
                            <div>
                                <p>Listos para entregar</p>
                                <h2>---</h2>
                                <p>2 vs. ayer</p>
                            </div>
                        </div>
                        <div className="card_income text-gray-900 bg-gray-50 rounded-sm p-4">
                            <i class="bxs bx-dollar"></i>
                            <div>
                                <p>Ingresos del día</p>
                                <h2>---</h2>
                                <p>12% vs. ayer</p>
                            </div>
                        </div>
                    </div>
                    <section>
                        <h2>Últimas reparaciones</h2>
                        <table>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Placa</th>
                                    <th>Vehículo</th>
                                    <th>Propietario</th>
                                    <th>Fecha ingreso</th>
                                    <th>Estado</th>
                                </tr>
                            </thead>
                        </table>
                    </section>
                    <div>
                        <section>
                            <h2>Estado de reparaciones</h2>
                        </section>
                        <section>
                            <h2>Ingresos por medio de pago</h2>
                        </section>
                    </div>
                    </section>
                </main>
            </div>
        </div>
    );
}