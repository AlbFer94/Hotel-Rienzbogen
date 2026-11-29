import { NavLink } from "react-router";
import LogoSymbol from "./LogoSymbol";
import { useLanguage } from "@/context/LanguageContext";
import { hotel } from "@/data/hotel";
import { regole } from "@/data/regole";
import { formattaOra, formattaData } from "@/utils/formati";
import { stagioni } from "@/data/stagioni";
import "./AppFooter.css";

function AppFooter() {
    const { lingua, traduzione } = useLanguage();

    return (
        <footer className="app-footer">
            <div className="container">
                <div className="grid">
                    <div className="column">
                        <NavLink to="/" className="brand">
                            <LogoSymbol height={32} />
                            <span>{hotel.nome}</span>
                        </NavLink>
                        <p className="text">
                            {`${hotel.indirizzo.comune[lingua]} - ${hotel.zona.valle[lingua]}`}<br />
                            {hotel.zona.regione[lingua]}
                        </p>
                    </div>

                    <div className="column">
                        <h4 className="column-title">{traduzione.footer.orari}</h4>
                        <p className="text">
                            {traduzione.footer.stagioneEstiva}: {formattaData(lingua, stagioni.apertura[1].da)} – {formattaData(lingua, stagioni.apertura[1].a)}<br />
                            {traduzione.footer.stagioneInvernale}: {formattaData(lingua, stagioni.apertura[0].da)} – {formattaData(lingua, stagioni.apertura[0].a)}
                        </p>
                        <p className="text">
                            {traduzione.regole.checkIn}: {formattaOra(lingua, regole.checkIn.da)} – {formattaOra(lingua, regole.checkIn.a)}<br />
                            {traduzione.regole.checkOut}: {formattaOra(lingua, regole.checkOut)}
                        </p>
                    </div>

                    <div className="column">
                        <h4 className="column-title">{traduzione.footer.contatti}</h4>
                        <p className="text">
                            {hotel.indirizzo.via}<br />
                            {hotel.indirizzo.comune[lingua]} {hotel.indirizzo.cap} {hotel.indirizzo.provincia} <br />
                            <a href={hotel.telefono} className="link">{hotel.telefono}</a><br />
                            <a href={hotel.email} className="link">{hotel.email}</a>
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
