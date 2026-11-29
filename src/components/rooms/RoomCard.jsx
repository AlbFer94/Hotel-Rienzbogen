import "./RoomCard.css";

function RoomCard(props) {

    const cardElements = {
        name: props.name,
        meta: props.meta,
        image: props.image,
        description: props.description,
        price: props.price,
        badge: props.badge
    }
    return (
        <article className="room-card">
            <div className="media">
                <img
                    className="image"
                    src={cardElements.image}
                    alt={cardElements.name}
                />
                <span className="badge">{cardElements.badge}</span>
            </div>

            <div className="body">
                <h3 className="name">{cardElements.name}</h3>
                <p className="meta">{cardElements.meta}</p>
                <p className="description">
                    {cardElements.description}
                </p>
                <p className="price">{cardElements.price}</p>
                <a className="link" href="#">
                    Scopri la camera
                </a>
            </div>
        </article>
    );
}

export default RoomCard;
