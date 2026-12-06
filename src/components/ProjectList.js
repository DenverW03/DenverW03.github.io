import projects from '@/data/projects';

export default function ProjectList() {
  return (
    <div className="project-list">
      {projects.map((p) => (
        <div key={p.link} className="project">
          <a href={p.link} className="project-name">{p.name}</a>
          <p>{p.description}</p>
          <div className="project-langs">{p.languages.join(' • ')}</div>
        </div>
      ))}
    </div>
  );
}
