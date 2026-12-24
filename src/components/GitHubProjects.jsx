import { useEffect, useState } from "react";

function GitHubProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProjects() {
      try {
        const response = await fetch(
          "https://api.github.com/search/repositories?q=user:salunkeanushka15-cpu+topic:portfolio&sort=updated&per_page=12"
        );

        if (!response.ok) {
          throw new Error("Unable to load GitHub projects.");
        }

        const data = await response.json();
        setProjects(data.items || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  return (
    <div className="github-projects">
      <div className="github-heading">
        <span>MORE FROM GITHUB</span>
        <a
          href="https://github.com/salunkeanushka15-cpu"
          target="_blank"
          rel="noreferrer"
        >
          VIEW GITHUB PROFILE ↗
        </a>
      </div>

      {loading && <p>Loading repositories...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && projects.length === 0 && (
        <p>
          No portfolio repositories found yet. Add the portfolio topic
          to your GitHub repositories to display them here.
        </p>
      )}

      <div className="github-project-grid">
        {projects.map((project) => (
          <article className="github-project-card" key={project.id}>
            <span>GITHUB REPOSITORY</span>

            <h3>{project.name.replaceAll("-", " ")}</h3>

            <p>
              {project.description || "Explore this project on GitHub."}
            </p>

            <div className="github-project-meta">
              <span>{project.language || "Multiple technologies"}</span>
              <span>★ {project.stargazers_count}</span>
            </div>

            <a
              href={project.html_url}
              target="_blank"
              rel="noreferrer"
            >
              EXPLORE PROJECT ↗
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}

export default GitHubProjects;