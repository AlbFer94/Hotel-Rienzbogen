import Hero from "@/components/home/Hero";
import RoomList from "@/components/rooms/RoomList";
import { useLanguage } from "@/context/LanguageContext";
import { camere } from "@/data/camere";

function HomePage() {
    const { traduzione } = useLanguage();

    return (
        <>
            <Hero />
            <section className="page-section">
                <h2>{traduzione.camere.titolo}</h2>
                <RoomList camere={camere} />
            </section>
        </>
    );
}

export default HomePage;