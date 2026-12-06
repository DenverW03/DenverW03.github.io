import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import PostMeta from '@/components/PostMeta';

export const metadata = { title: 'Posts' };

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <section className="section">
      <h1 className="heading title">Posts</h1>
      <div className="post-list">
        {posts.map((post) => (
          <div key={post.slug} className="post-item">
            <PostMeta post={post} />
            <Link href={`/blog/${post.slug}`} className="post-item-title">{post.title}</Link>
            {post.description && <p>{post.description}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
