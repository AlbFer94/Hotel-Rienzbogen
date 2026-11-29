import { useState } from "react";
import { NavLink } from "react-router";
import LogoSymbol from "./LogoSymbol";
import { useLanguage } from "@/context/LanguageContext";
import "./AppNavbar.css";

function AppNavbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { lingua, setLingua, traduzione } = useLanguage();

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
                <NavLink to="/rooms" className="nav-link" onClick={closeMenu}>{traduzione.nav.camere}</NavLink>
                <NavLink to="/services" className="nav-link" onClick={closeMenu}>{traduzione.nav.servizi}</NavLink>
                <NavLink to="/contacts" className="nav-link" onClick={closeMenu}>{traduzione.nav.contatti}</NavLink>
                <NavLink to="/about" className="nav-link" onClick={closeMenu}>{traduzione.nav.about}</NavLink>
                <NavLink to="/contacts" className="btn-cta" onClick={closeMenu}>{traduzione.cta.richiediDisponibilita}</NavLink>
            </nav>

            <div className="topnav-actions">
                <div className="lang-switch" role="group" aria-label={traduzione.header.cambiaLingua}>
                    {["it", "de", "en"].map((item) => (
                        <button
                            key={item}
                            type="button"
                            className={lingua === item ? "active" : ""}
                            onClick={() => setLingua(item)}
                        >
                            {item}
                        </button>
                    ))}
                </div>


                <button
                    type="button"
                    onClick={toggle}
                    className="icon"
                    aria-label={isOpen ? traduzione.header.chiudiMenu : traduzione.header.apriMenu}
                    aria-expanded={isOpen}
                >
                    <i className={`fa ${isOpen ? "fa-times" : "fa-bars"}`}></i>
                </button>
            </div>
        </header>
    );
}

export default AppNavbar;