import { useState } from "react";
import { NavLink, Link } from "react-router";
import LogoSymbol from "./LogoSymbol";
import { useLanguage } from "@/context/LanguageContext";
import { LINGUE } from "@/data/lingue";
import { hotel } from "@/data/hotel";
import "./AppNavbar.css";

function AppNavbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { lingua, setLingua, traduzione } = useLanguage();

    function toggle() {
        setIsOpen(!isOpen);
    }

    function closeMenu() {
        setIsOpen(false);
    }

    return (
        <header className="app-navbar">
            <Link to="/" className="brand" onClick={closeMenu}>
                <LogoSymbol height={38} />
                <span>{hotel.nome}</span>
            </Link>

            <nav className={isOpen ? "menu is-open" : "menu"}>
                <NavLink to="/rooms" className="link" onClick={closeMenu}>{traduzione.nav.camere}</NavLink>
                <NavLink to="/services" className="link" onClick={closeMenu}>{traduzione.nav.servizi}</NavLink>
                <NavLink to="/contacts" className="link" onClick={closeMenu}>{traduzione.nav.contatti}</NavLink>
                <NavLink to="/about" className="link" onClick={closeMenu}>{traduzione.nav.about}</NavLink>
                <NavLink to="/contacts" className="btn-cta" onClick={closeMenu}>{traduzione.cta.richiediDisponibilita}</NavLink>
            </nav>

            <div className="actions">
                <div className="lang-switch" role="group" aria-label={traduzione.header.cambiaLingua}>
                    {LINGUE.map((item) => (
                        <button
                            key={item}
                            type="button"
                            aria-pressed={lingua === item}
                            onClick={() => setLingua(item)}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                <button
                    type="button"
                    onClick={toggle}
                    className="menu-toggle"
                    aria-label={isOpen ? traduzione.header.chiudiMenu : traduzione.header.apriMenu}
                    aria-expanded={isOpen}
                >
                    <span className="material-symbols-outlined" aria-hidden="true">
                        {isOpen ? "close" : "menu"}
                    </span>
                </button>
            </div>
        </header>
    );
}

export default AppNavbar;