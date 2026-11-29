import { useContext, useState } from "react";
import { NavLink } from "react-router";
import LogoSymbol from "./LogoSymbol";
import LanguageContext from "@/context/LanguageContext";
import { dizionario } from "@/data/dizionario";
import "./AppNavbar.css";

function AppNavbar() {
    const [isOpen, setIsOpen] = useState(false);
    const datiGlobali = useContext(LanguageContext);
    let lang = datiGlobali.lingua;


    function toggle() {
        setIsOpen(!isOpen);
    }

    const closeMenu = () => setIsOpen(false);

    return (
        <header className="topnav">
            <NavLink to="/" className="hotel-name" end onClick={closeMenu}>
                <LogoSymbol height={38} />
                <span>Hotel <br></br> Rienzbogen</span>
            </NavLink>

            <nav className={`nav-menu ${isOpen ? "opened" : "closed"}`}>
                <NavLink to="/rooms" className="nav-link" onClick={closeMenu}>{dizionario[lang].nav.camere}</NavLink>
                <NavLink to="/services" className="nav-link" onClick={closeMenu}>{dizionario[lang].nav.servizi}</NavLink>
                <NavLink to="/contacts" className="nav-link" onClick={closeMenu}>{dizionario[lang].nav.contatti}</NavLink>
                <NavLink to="/contacts" className="btn-cta" onClick={closeMenu}>{dizionario[lang].cta.richiediDisponibilita}</NavLink>
            </nav>

            <div className="topnav-actions">
                <div className="lang-switch" role="group" aria-label="Selettore lingua">
                    {["it", "de", "en"].map((item) => (
                        <button
                            key={item}
                            type="button"
                            className={lang === item ? "active" : ""}
                            onClick={() => datiGlobali.setLingua(item)}
                        >
                            {item}
                        </button>
                    ))}
                </div>


                <button
                    type="button"
                    onClick={toggle}
                    className="icon"
                    aria-label={isOpen ? "Chiudi menu" : "Apri menu"}
                    aria-expanded={isOpen}
                >
                    <i className={`fa ${isOpen ? "fa-times" : "fa-bars"}`}></i>
                </button>
            </div>
        </header>
    );
}

export default AppNavbar;