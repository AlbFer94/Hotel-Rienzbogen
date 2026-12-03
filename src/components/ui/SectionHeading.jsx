import './SectionHeading.css';

function SectionHeading({ eyebrow, title, intro, as: Tag = 'h2' }) {
  return (
    <div className="section-heading">
      <div className="heading">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        {title && <Tag className="title">{title}</Tag>}
      </div>
      {intro && <p className="intro">{intro}</p>}
    </div>
  );
}

export default SectionHeading;
