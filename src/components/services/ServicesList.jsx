import ServiceItem from "./ServiceItem";
import "./ServicesList.css";

function ServicesList({ servizi }) {
    return (
        <ul className="service-list">
            {servizi.map(element => (
                <li key={element.id}>
                    <ServiceItem servizio={element} />
                </li>
            ))}
        </ul>
    );
}

export default ServicesList;
