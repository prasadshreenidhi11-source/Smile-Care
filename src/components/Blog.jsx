import React from "react";
import "./Blog.css";

const blogs = [
  {
    category: "DENTAL CARE",
    title: "How to keep your smile healthy every day",
    description:
      "Simple daily habits that help protect your teeth and keep your smile looking its best.",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=85",
  },
  {
    category: "COSMETIC DENTISTRY",
    title: "What makes a confident smile?",
    description:
      "Discover how modern cosmetic dentistry can enhance your natural smile while keeping it authentic.",
    image:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=85",
  },
  {
    category: "ORAL HEALTH",
    title: "Why regular dental visits matter",
    description:
      "Regular checkups help detect problems early and keep your oral health on track.",
    image:
      "https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&w=1200&q=85",
  },
];

function Blog() {
  return (
    <section className="blog-section" id="blog">
      <div className="blog-heading">
        <p className="blog-eyebrow">FROM OUR JOURNAL</p>

        <h2>
          Better habits.
          <br />
          <em>Better smiles.</em>
        </h2>

       
      </div>

      <div className="blog-grid">
        {blogs.map((blog, index) => (
          <article className="blog-card" key={index}>
            <div className="blog-image">
              <img src={blog.image} alt={blog.title} />
            </div>

            <div className="blog-overlay" />

            <div className="blog-content">
              <span className="blog-category">{blog.category}</span>

              <h3>{blog.title}</h3>

              <div className="blog-extra">
                <p>{blog.description}</p>

                <a href="#contact" className="blog-link">
                  Read Article
                  <span>↗</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Blog;