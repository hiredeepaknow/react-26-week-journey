import "./App.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import ProjectCard from "./components/ProjectCard";
import SkillItem from "./components/SkillItem";

function App() {
  // Data for our components
  const navLinks = [
    { name: "Home", url: "/" },
    { name: "Projects", url: "#projects" },
    { name: "Skilss", url: "#skills" },
    { name: "Journey", url: "#log" },
    { name: "Contact", url: "#contact" },
  ];

  const projects = [
    {
      title: "Personal Portfolio",
      description: "My first React project showcasing my journey",
      tech: ["React", "Css", "Javascript"],
      dayCompleted: 2,
    },
    {
      title: "Todo List App",
      description: "Coming soon in Week 3-4",
      tech: ["React", "LocalStorage", "Hooks"],
      dayCompleted: 21,
    },
    {
      title: "Weather Dashboard",
      description: "API integration project",
      tech: ["React", "API", "Async/Await"],
      dayCompleted: 35,
    },
  ];

  const skills = [
    { skill: "React Components", level: "Beginner", category: "Frontend" },
    { skill: "Props & State", level: "Beginner", category: "React" },
    { skill: "JavaScript ES6+", level: "Intermediate", category: "Language" },
    { skill: "CSS Styling", level: "Intermediate", category: "Styling" },
    { skill: "Git & GitHub", level: "Beginner", category: "Tools" },
  ];

  return (
    <div className="App">
      <Header />
      <Navigation links={navLinks} />
      <section className="about-section">
        <h2> My 26-Week React Journey</h2>
        <p>
          Welcome to my learning portfolio! I'm on a mission to master React in
          26 weeks. Each day, I'll build something new and document my progress
          here.
        </p>
        <p>
          <strong>Current Status:</strong> Day 2 - Learning Components & Props
        </p>
      </section>
      <section id="projects">
        <h2>My projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              tech={project.tech}
              dayCompleted={project.dayCompleted}
            />
          ))}
        </div>
      </section>
      <section id="skills">
        <h2> Skills I'm Learning</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <SkillItem
              key={index}
              skill={skill.skill}
              level={skill.level}
              category={skill.category}
            />
          ))}
        </div>
      </section>
      <section id="log">
        <h2>Journey Log</h2>
        <div className="log-entry">
          <h3>Day 2: Components & Props</h3>
          <p>
            <strong>Date:</strong> {new Date().toDateString()}
          </p>
          <p>
            <strong>What I built:</strong> Portfolio with 5 components
          </p>
          <p>
            <strong>Key learning:</strong> Props are how parent components pass
            data to children
          </p>
          <p>
            <strong>Next:</strong> State and interactivity!
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default App;
