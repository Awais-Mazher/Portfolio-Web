import React, {useEffect, useRef} from "react";
import "./Projects.css";

import project1 from "../../assets/Project-1.jpg";
import project2 from "../../assets/Project-2.jpg";
import project3 from "../../assets/Project-3.jpg";

const projects = [
  {
    index: "01",
    category: "My Final Year Project",
    title: "CodeEmerge",
    description:
      "A full-stack coding platform inspired by LeetCode, featuring coding challenges, real-time code execution, AI-powered code analysis, user authentication, and progress tracking.",
    tags: ["Monaco", "Judge0 API", "Responsive UI"],
    image: project1,
    link: "https://code-emerge-fe.vercel.app",
  },
  {
    index: "02",
    category: "Full Stack Application",
    title: "Osprey Webshop",
    description:
      "A full-stack webshop for a metal powder selling company named Osprey. I am currently building this webshop under a team in Burnt Brains.",
    tags: ["React", "Node", "Hubspot"],
    image: project2
  },
  {
    index: "03",
    category: "Marketing Website",
    title: "Recion's Website",
    description:
      "A modern, responsive website for a piping company named Recion. Currently working as the primary developer in the creation of this website at Burnt Brains.",
    tags: ["Hubspot", "HubL"],
    image: project3
  },
];

const Projects = () => {

  const headingRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(headingRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="projects-section" id="projects-section">
      <div className="projects-intro">
        <h1 ref={headingRef} className="main-heading">My Projects</h1>
      </div>

      <div className="projects-list">
        {
          projects.map((project, i) => (
            <div key={i} className="project-sticky" style={{ top: `calc(var(--sticky-base, 90px) + ${i * 24}px)`, zIndex: i + 1 }}>
              <article className="project-card">
                <div className="project-card-media">
                  {
                    project.image ? (
                      <img src={project.image} alt={project.title} />
                    ) : (
                      <div className="project-card-placeholder">
                        <span>{project.index}</span>
                      </div>
                    )}
                </div>

                <div className="project-card-body">
                  <span className="project-card-index">{project.index}</span>
                  <span className="project-card-category">
                    {project.category}
                  </span>

                  <h2 className="project-card-title">{project.title}</h2>
                  <p className="project-card-description">
                    {project.description}
                  </p>

                  <ul className="project-card-tags">
                    {
                      project.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))
                    }
                  </ul>
                  {
                    project.link ? <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-card-link">
                                    See Project
                                    <span aria-hidden="true">→</span>
                                  </a>
                    : <></>
                  }
                </div>
              </article>
            </div>
          ))
        }
      </div>
    </section>
  );
};

export default Projects;