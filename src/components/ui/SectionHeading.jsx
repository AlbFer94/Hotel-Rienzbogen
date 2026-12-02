import './SectionHeading.css';

function SectionHeading({ eyebrow, title, intro }) {
    return (
        <div className="section-heading">
            <div className="heading">
                {eyebrow && <p className="eyebrow">{eyebrow}</p>}
                {title && <h2 className="title">{title}</h2>}
            </div>
            {intro && <p className="intro">{intro}</p>}
        </div>
    );
}

export default SectionHeading;
