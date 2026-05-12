import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BlogCard from "./components/BlogCard";
import blogData from "./data/blogData";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import BlogDetails from "./pages/BlogDetails";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = blogData.filter((post) => {
    const searchText = searchTerm.toLowerCase();
    const title = post.title.toLowerCase();
    const tags = post.tags.join(" ").toLowerCase();

    return title.includes(searchText) || tags.includes(searchText);
  });

  return (
    <div>
      <Header searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <Routes>
        <Route
          path="/"
          element={
            <main>
              {filteredPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </main>
          }
        />

        <Route path="/blog/:id" element={<BlogDetails posts={blogData} />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
