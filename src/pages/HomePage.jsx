import Hero from "@/components/home/Hero";
import RoomList from "@/components/rooms/RoomList";
import ServicesList from "@/components/services/ServicesList";
import { useLanguage } from "@/context/LanguageContext";
import { camere } from "@/data/camere";
import { servizi } from "@/data/servizi";
import { Link } from "react-router";

function HomePage() {
    const { traduzione } = useLanguage();

    const serviziHome = servizi.filter(element => element.inHome);

    return (
        <>
            <Hero />
            <section className="page-section">
                <h2>{traduzione.camere.titolo}</h2>
                <RoomList camere={camere} />
            </section>
            <section className="page-section">
                <h2>{traduzione.servizi.titolo}</h2>
                <ServicesList servizi={serviziHome} />
                <Link to="/services" className="btn-cta">{traduzione.cta.tuttiServizi}</Link>
            </section>
        </>
    );
}

export default HomePage;