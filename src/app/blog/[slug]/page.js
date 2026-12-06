import { getAllSlugs, getPost } from '@/lib/posts';
import PostMeta from '@/components/PostMeta';

export const dynamicParams = false;

// Must be async: Next 14's dev server doesn't detect a sync version under output: 'export'.
export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const post = await getPost(params.slug);
  return { title: post.title, description: post.description || undefined };
}

export default async function BlogPost({ params }) {
  const post = await getPost(params.slug);

  return (
    <article className="post">
      <PostMeta post={post} />
      <h1 className="heading title">{post.title}</h1>
      <div className="prose full" dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  );
}
