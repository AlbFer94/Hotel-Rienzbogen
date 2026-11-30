import RoomCard from "./RoomCard";
import "./RoomList.css";

function RoomList({ camere }) {
    return (
        <ul className="room-list">
            {camere.map(element => (
                <li key={element.id}>
                    <RoomCard camera={element} />
                </li>
            ))}
        </ul>
    );
}

export default RoomList;
