import { Link } from "react-router-dom";

function BlogCard({ post }) {
  return (
    <Link
      to={`/blog/${post.id}`}
      style={{
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <article
        style={{
          border: "1px solid #ccc",
          padding: "1rem",
          marginBottom: "1rem",
          borderRadius: "10px",
          cursor: "pointer",
          transition: "0.3s",
        }}
      >
        <h2>{post.title}</h2>

        <p>{post.summary}</p>

        <p>
          <strong>Author:</strong> {post.author}
        </p>

        <div>
          {post.tags.map((tag, index) => (
            <span
              key={index}
              style={{
                marginRight: "0.5rem",
                fontSize: "0.9rem",
              }}
            >
              #{tag}
            </span>
          ))}
        </div>
      </article>
    </Link>
  );
}

export default BlogCard;
