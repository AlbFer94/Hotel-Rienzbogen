import Hero from '@/components/home/Hero';
import RoomCarousel from '@/components/home/RoomCarousel';
import ServicesList from '@/components/services/ServicesList';
import SectionHeading from '@/components/ui/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';
import { camere } from '@/data/camere';
import { hotel } from '@/data/hotel';
import { regole } from '@/data/regole';
import { servizi } from '@/data/servizi';
import { formattaPrezzo } from '@/utils/formati';
import { traduci } from '@/utils/traduci';
import { Link } from 'react-router';

function HomePage() {
    const { lingua, traduzione } = useLanguage();

    const serviziHome = servizi.filter(element => element.inHome);
    const tipologie = traduci(lingua, "camere.tipologie", {
        numero: camere.length,
    });
    const prezzoMezzaPensione = formattaPrezzo(lingua, regole.mezzaPensione);
    const prezziInfo = traduci(lingua, "camere.prezziInfo", {
        prezzo: prezzoMezzaPensione,
    });
    const fasciaGratuita = regole.cancellazione.find(
        fascia => fascia.penale === 0
    );
    const cancellazione = fasciaGratuita
        ? traduci(lingua, "camere.cancellazione", {
            numero: fasciaGratuita.daGiorni,
        })
        : "";
    const serviziIntro = traduci(lingua, "servizi.intro", {
        skibus: hotel.distanze.skibusMetri,
        impianti: hotel.distanze.impiantiKm,
    });
    const titolari = new Intl.ListFormat(lingua, {
        type: "conjunction",
    }).format(hotel.titolari);
    const famigliaIntro = traduci(lingua, "home.famiglia.testo", {
        camere: hotel.camereTotali,
        titolari,
    });

    return (
        <>
            <Hero />
            <section className="page-section">
                <SectionHeading
                    eyebrow={tipologie}
                    title={traduzione.camere.titolo}
                    intro={`${prezziInfo} ${cancellazione}`.trim()}
                />
                <RoomCarousel camere={camere} />
            </section>
            <section className="page-section">
                <SectionHeading
                    title={traduzione.servizi.titolo}
                    intro={serviziIntro}
                />
                <ServicesList servizi={serviziHome} />
                <Link to="/services" className="btn-cta">{traduzione.cta.tuttiServizi}</Link>
            </section>
            <section className="page-section">
                <SectionHeading
                    title={traduzione.home.famiglia.titolo}
                    intro={famigliaIntro}
                />
                <Link to="/about" className="btn-cta">{traduzione.nav.about}</Link>
            </section>
        </>
    );
}

export default HomePage;