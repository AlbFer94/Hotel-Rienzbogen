import { Link } from "react-router";
import LogoSymbol from "./LogoSymbol";
import { useLanguage } from "@/context/LanguageContext";
import { hotel } from "@/data/hotel";
import { regole } from "@/data/regole";
import { formattaOra, formattaData } from "@/utils/formati";
import { stagioni } from "@/data/stagioni";
import "./AppFooter.css";

function AppFooter() {
    const { lingua, traduzione } = useLanguage();

    const estate = stagioni.apertura.find(item => item.stagione === "estate");
    const inverno = stagioni.apertura.find(item => item.stagione === "inverno");



    return (
        <footer className="app-footer">
            <div className="container">
                <div className="grid">
                    <div className="column">
                        <Link to="/" className="brand">
                            <LogoSymbol height={32} />
                            <span>{hotel.nome}</span>
                        </Link>
                        <p className="text">
                            {`${hotel.indirizzo.comune[lingua]} – ${hotel.zona.valle[lingua]}`}<br />
                            {hotel.zona.regione[lingua]}
                        </p>
                    </div>

                    <div className="column">
                        <p className="column-title">{traduzione.footer.orari}</p>
                        <p className="text">
                            {traduzione.footer.stagioneEstiva}: {formattaData(lingua, estate.da)} – {formattaData(lingua, estate.a)}<br />
                            {traduzione.footer.stagioneInvernale}: {formattaData(lingua, inverno.da)} – {formattaData(lingua, inverno.a)}
                        </p>
                        <p className="text">
                            {traduzione.regole.checkIn}: {formattaOra(lingua, regole.checkIn.da)} – {formattaOra(lingua, regole.checkIn.a)}<br />
                            {traduzione.regole.checkOut}: {formattaOra(lingua, regole.checkOut)}
                        </p>
                    </div>

                    <div className="column">
                        <p className="column-title">{traduzione.footer.contatti}</p>
                        <p className="text">
                            {hotel.indirizzo.via}<br />
                            {hotel.indirizzo.cap} {hotel.indirizzo.comune[lingua]} ({hotel.indirizzo.provincia})<br />
                            <a href={`tel:${hotel.telefono.replace(/\s+/g, "")}`} className="link">{hotel.telefono}</a><br />
                            <a href={`mailto:${hotel.email}`} className="link">{hotel.email}</a>
                        </p>
                    </div>
                </div>

                <div className="bottom-bar">
                    <span>© 2026 Hotel Rienzbogen.</span>
                    <span>{traduzione.footer.notaDemo}</span>
                </div>
            </div>
        </footer>
    );
}

export default AppFooter;
