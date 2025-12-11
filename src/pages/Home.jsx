import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight, Tag } from "lucide-react";
import { getBlogs } from "../services/api";

const CATEGORIES = ["All", "Technology", "Design", "Development", "Lifestyle", "Career"];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const data = await getBlogs();
        setBlogs(data);
      } catch (err) {
        console.error("Failed to fetch blogs", err);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      {}
      <section className="relative bg-primary-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2072')] bg-cover bg-center opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Discover Stories That <span className="text-primary-400">Inspire</span>
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            A community of writers, thinkers, and creators sharing their expertise and experiences.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/register"
              className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-full font-semibold transition-all shadow-lg shadow-primary-500/30 hover:shadow-primary-600/40"
            >
              Start Reading
            </Link>
            <Link
              to="/create-blog"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-3 rounded-full font-semibold transition-all border border-white/20"
            >
              Write a Story
            </Link>
          </div>
        </div>
      </section>

      {}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {}
        <div className="flex overflow-x-auto pb-8 gap-2 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full whitespace-nowrap transition-all ${selectedCategory === cat
                ? "bg-primary-600 text-white shadow-md shadow-primary-600/20"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <article
              key={blog.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group flex flex-col"
            >
              <div className="relative h-48 overflow-hidden shrink-0">
                <img
                  src={blog.image || "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2072"}
                  alt={blog.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary-700 uppercase tracking-wider shadow-sm">
                  {blog.category || "General"}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center text-slate-400 text-sm mb-4 space-x-4">
                  <div className="flex items-center">
                    <User size={14} className="mr-1" />
                    {blog.author_username || "Unknown"}
                  </div>
                  <div className="flex items-center">
                    <Calendar size={14} className="mr-1" />
                    {new Date(blog.created_at).toLocaleDateString()}
                  </div>
                </div>

                <h2 className="text-xl font-bold text-slate-800 mb-3 line-clamp-2 group-hover:text-primary-600 transition-colors">
                  {blog.title}
                </h2>
                <p className="text-slate-600 mb-6 line-clamp-3 text-sm leading-relaxed flex-1">
                  {blog.content}
                </p>

                <Link
                  to={`/blog/${blog.id}`}
                  className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 group/link mt-auto"
                >
                  Read Article
                  <ArrowRight size={16} className="ml-2 transform group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
          {blogs.length === 0 && (
            <div className="col-span-full text-center py-12 text-slate-500">
              No blogs found. Be the first to write one!
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
