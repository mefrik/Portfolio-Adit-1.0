export default function SectionHeading({
  eyebrow,
  title,
  description,
  chapter,
}) {
  return (
    <div className="section-heading">
      {chapter && (
        <span className="story-chapter-label">CHAPTER {chapter}</span>
      )}

      <span className="eyebrow">{eyebrow}</span>

      <h2>{title}</h2>

      {description && <p>{description}</p>}
    </div>
  );
}
