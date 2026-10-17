import Link from "next/link";

export default function Registro(){
    return <div>
        <form className="bg-white shadow-md max-w-md mx-auto mt-10 p-8 rounded">

            <h1 className="text-center uppercase mb-6 mt-4 text-xl font-bold">Registro</h1>

            <div className="mb-4 flex flex-col">
                <label htmlFor="Usuario" className="form-label">Usuario</label>
                <input id="Usuario" className="form-control border border-gray-400 rounded h-8 mt-2"/>
            </div>

            <div className="mb-4 flex flex-col">
                <label htmlFor="Contrasena" className="form-label">Contraseña</label>
                <input type="password" id="Contrasena" className="form-control border border-gray-400 rounded h-8 mt-2"/>
            </div>

            <div className="mb-4 flex flex-col">
                <label htmlFor="Email" className="form-label">Email</label>
                <input id="Email" className="form-control border border-gray-400 rounded h-8 mt-2"/>
            </div>

            <div className="mb-4 flex flex-col">
                <label htmlFor="Telefono" className="form-label">Telefono</label>
                <input id="Telefono" className="form-control border border-gray-400 rounded h-8 mt-2"/>
            </div>

            <div className="mb-4 flex flex-col">
                <label htmlFor="Fecha_Nacimiento" className="form-label">Fecha de Nacimiento</label>
                <input type="date" id="Fecha_Nacimiento" className="form-control border border-gray-400 rounded h-8 mt-2"/>
            </div>

            <button className="bg-blue-500 hover:bg-blue-400 cursor-pointer text-white py-2 px-2 rounded w-full mt-2">Ingresar</button>

            <p className="mt-4">Ya tienes una cuenta? <Link href="/ingreso"><span className="text-blue-500 hover:text-blue-400 font-bold cursor-pointer">Inicia Sesión</span></Link></p>            

        </form>
    </div>
}