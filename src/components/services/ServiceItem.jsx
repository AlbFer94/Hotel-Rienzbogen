import "./ServiceItem.css";
import { useLanguage } from "@/context/LanguageContext";

function ServiceItem({ servizio }) {
    const { lingua } = useLanguage();

    return (
        <article className="service-item">
            <span className="icon material-symbols-outlined" aria-hidden="true">
                {servizio.icona}
            </span>

            <div className="body">
                <h3 className="name">{servizio.nome[lingua]}</h3>
                <p className="description">
                    {servizio.descrizioneBreve[lingua]}
                </p>
            </div>
        </article>
    );
}

export default ServiceItem;
