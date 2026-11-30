import RoomCard from "./RoomCard";
import { useLanguage } from "@/context/LanguageContext";
import { camere } from "@/data/camere";
import "./RoomList.css";


function RoomList() {
    const { traduzione } = useLanguage();

    return (
        <>
            <h2>{traduzione.camere.titolo}</h2>
            <ul className="room-list">
                {camere.map(element => (
                    <li key={element.id}>
                        <RoomCard camera={element} />
                    </li>
                ))}
            </ul>
        </>
    );
}

export default RoomList;
