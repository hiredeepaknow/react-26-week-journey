export default function SkillItem({ skill, level, category }) {
  const getLevelColor = () => {
    if (level === "Beginner") return "blue";
    if (level === "Intermediate") return "green";
    if (level === "Advanced") return "purple";
    return "gray";
  };
  return (
    <div className="skill-item">
      <h4>{skill}</h4>
      <p>Category: {category}</p>
      <div className="level-indicator">
        <span style={{ color: getLevelColor() }}>Level: {level}</span>
      </div>
    </div>
  );
}
