import ProjectList from '@/components/ProjectList';

export const metadata = { title: 'Projects' };

export default function Projects() {
  return (
    <section className="section">
      <h1 className="heading title">Projects</h1>
      <ProjectList />
    </section>
  );
}
