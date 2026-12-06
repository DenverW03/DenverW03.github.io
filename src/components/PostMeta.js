export default function PostMeta({ post }) {
  return (
    <div className="post-meta">
      <time dateTime={post.date}>{post.date}</time>
      {' • '}{post.words} words • {post.minutes} {post.minutes === 1 ? 'minute' : 'minutes'}
      {post.tags.map((tag) => (
        <span key={tag}> • #{tag}</span>
      ))}
    </div>
  );
}
