
import "./globals.css";
import Navbar from "../../components/Navbar";
import Services from "../../components/Services";
import Footer from "../../components/footer";
import AboutUs from "../../components/AboutUs";
import Brands from "../../components/Brands";

export default function HomePage() {
    return (
        <div className="min-h-screen overflow-x-hidden bg-slate-950 text-white">
            <Navbar />

            <main>
                {/* Inicio */}
                <section id="inicio" className="scroll-mt-24">
                    <img
                        src="/images/image.png"
                        alt="Bienvenido a ColdCar"
                        className="block h-auto w-full object-cover"
                    />
                </section>

                {/* Nosotros */}
                <AboutUs />

                {/* Servicios */}
                <Services />

                {/* Marcas */}
                <Brands />
            </main>

            {/* Contacto */}
            <Footer />
        </div>
    );
}
