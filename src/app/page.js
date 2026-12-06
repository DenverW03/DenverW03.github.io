import Link from 'next/link';
import { getAllPosts, getPost } from '@/lib/posts';
import PostMeta from '@/components/PostMeta';
import ProjectList from '@/components/ProjectList';

export default async function Home() {
  const posts = getAllPosts();
  const latest = posts[0] ? await getPost(posts[0].slug) : null;
  const older = posts.slice(1, 6);

  return (
    <>
      {latest && (
        <article className="post">
          <PostMeta post={latest} />
          <h1 className="heading title">
            <Link href={`/blog/${latest.slug}`}>{latest.title}</Link>
          </h1>
          <div className="prose preview" dangerouslySetInnerHTML={{ __html: latest.html }} />
          <Link href={`/blog/${latest.slug}`} className="mono-link">Keep reading →</Link>
        </article>
      )}

      {older.length > 0 && (
        <section className="section">
          <h2 className="heading section-title">More posts</h2>
          <div className="post-list">
            {older.map((post) => (
              <div key={post.slug} className="post-item">
                <PostMeta post={post} />
                <Link href={`/blog/${post.slug}`} className="post-item-title">{post.title}</Link>
                {post.description && <p>{post.description}</p>}
              </div>
            ))}
          </div>
          <Link href="/blog" className="mono-link">All posts →</Link>
        </section>
      )}

      <section className="section">
        <h2 className="heading section-title">Projects</h2>
        <ProjectList />
      </section>
    </>
  );
}
