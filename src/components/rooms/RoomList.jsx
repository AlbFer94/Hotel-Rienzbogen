import RoomCard from "./RoomCard";
import { useLanguage } from "@/context/LanguageContext";
import { camere } from "@/data/camere";
import "./RoomList.css";


function RoomList() {
    const { lingua, traduzione } = useLanguage();

    return (
        <ul className="room-list">
            {camere.map(element => (
                <li key={element.id}>
                    <RoomCard
                        name={element.nome[lingua]}
                        meta={element.descrizioneBreve[lingua]}
                        image={element.foto[0].src}
                        description={element.descrizione[lingua]}
                        price={element.prezzi.bassa}
                        badge={element.etichetta[lingua]}
                    />
                </li>
            ))}
        </ul>
    );
}

export default RoomList;
