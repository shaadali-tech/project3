import { useParams } from "react-router-dom";

function BlogDetails({ posts }) {
  const { id } = useParams();

  const post = posts.find((p) => p.id === Number(id));

  if (!post) {
    return <h2>Post not found</h2>;
  }

  return (
    <div className="blog-details">
      <h1>{post.title}</h1>

      <p>{post.description}</p>

      <h3>Tags:</h3>

      <p>{post.tags.join(", ")}</p>
    </div>
  );
}

export default BlogDetails;
