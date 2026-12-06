import site from '@/data/site';

export const metadata = { title: 'About' };

export default function About() {
  return (
    <section className="section">
      <h1 className="heading title">Hi, I&apos;m Denver.</h1>
      <div className="prose">
        <p>I write about whatever I&apos;m currently interested in.</p>
        <p>
          You can find my code on <a href={site.github}>GitHub</a> and me on{' '}
          <a href={site.linkedin}>LinkedIn</a>.
        </p>
        <p>I&apos;m also a powerlifter, I competed at British Junior Nationals (IPF) 2025 and 2026, you can find my current numbers at <a href={"https://www.openpowerlifting.org/u/denverwhiteley"}>openpowerlifting</a>.</p>
      </div>
    </section>
  );
}
