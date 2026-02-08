export default function ProjectCard({
  title,
  description,
  tech,
  dayCompleted,
}) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="tech-stack">
        {tech.map((technology, index) => (
          <span key={index} className="tech-tag">
            {technology}
          </span>
        ))}
      </div>
      <p>Completed: day{dayCompleted}</p>
      <button className="view-btn">View Project </button>
    </div>
  );
}
