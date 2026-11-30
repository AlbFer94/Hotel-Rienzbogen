import Hero from "@/components/home/Hero";
import RoomList from "@/components/rooms/RoomList";

function HomePage() {
    return (
        <>
            <Hero />
            <section className="room-list-container">
                <RoomList />
            </section>
        </>
    );
}

export default HomePage;