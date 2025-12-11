import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Calendar, User, Clock, Share2, MessageCircle, Heart, Edit, Trash2 } from "lucide-react";
import { getBlog, deleteBlog } from "../services/api";
import { AuthContext } from "../context/AuthContext";

export default function BlogDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, token } = useContext(AuthContext); 
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const data = await getBlog(id);
        setBlog(data);
        console.log("Blog fetched:", data);
      } catch (err) {
        console.error("Failed to fetch blog", err);
        setError("Blog not found");
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);

  console.log("CurrentUser:", user);
  console.log("BlogAuthor:", blog?.author_username);

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this blog?")) {
      try {
        await deleteBlog(id, token);
        alert("Blog deleted successfully");
        navigate("/");
      } catch (err) {
        console.error("Failed to delete blog", err);
        alert("Failed to delete blog");
      }
    }
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (error || !blog) return <div className="text-center py-20 text-red-500">{error || "Blog not found"}</div>;

  const isAdmin = user && user.is_staff;

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {}
      <div className="h-[400px] w-full relative">
        <img
          src={blog.image || "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2072"}
          alt={blog.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-end">
              <div>
                <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium mb-4 inline-block">
                  {blog.category || "General"}
                </span>
                <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                  {blog.title}
                </h1>
              </div>
              {}
              {(isAdmin || (user && blog.author_username === user.username)) && (
                <div className="flex gap-3 mb-6">
                  <Link to={`/edit-blog/${id}`} className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors">
                    <Edit size={20} />
                  </Link>
                  <button onClick={handleDelete} className="bg-red-500/80 hover:bg-red-500 text-white p-2 rounded-full transition-colors">
                    <Trash2 size={20} />
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-6 text-slate-200">
              <div className="flex items-center">
                <div className="bg-slate-700 p-2 rounded-full mr-3">
                  <User size={20} />
                </div>
                <span className="font-medium">{blog.author_username || "Unknown"}</span>
              </div>
              <div className="flex items-center">
                <Calendar size={18} className="mr-2" />
                <span>{new Date(blog.created_at).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center">
                <Clock size={18} className="mr-2" />
                <span>{blog.readTime || "5 min read"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          {}
          <div
            className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-a:text-primary-600 hover:prose-a:text-primary-700"
            dangerouslySetInnerHTML={{ __html: blog.content }} 
          />

          {}
          <div className="border-t border-slate-100 mt-12 pt-8 flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <button className="flex items-center space-x-2 text-slate-500 hover:text-red-500 transition-colors group">
                <Heart size={24} className="group-hover:fill-current" />
                <span className="font-medium">124 Likes</span>
              </button>
              <button className="flex items-center space-x-2 text-slate-500 hover:text-primary-600 transition-colors">
                <MessageCircle size={24} />
                <span className="font-medium">18 Comments</span>
              </button>
            </div>
            <button className="flex items-center space-x-2 text-slate-500 hover:text-primary-600 transition-colors">
              <Share2 size={24} />
              <span className="font-medium">Share</span>
            </button>
          </div>
        </div>

        {}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-slate-800 mb-8">Comments (3)</h3>
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <div className="flex items-start space-x-4">
                  <div className="bg-slate-100 p-3 rounded-full">
                    <User size={20} className="text-slate-500" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-slate-800">Reader Name</h4>
                      <span className="text-sm text-slate-400">2 days ago</span>
                    </div>
                    <p className="text-slate-600">
                      Great article! I really agree with the points about AI-driven development. It's changing the game completely.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {}
      <div className="fixed bottom-0 left-0 w-full bg-black/80 text-white p-2 text-xs z-50">
        Debug: CurrentUser: {user ? user.username : "null"} | Author: {blog ? blog.author_username : "null"} | Match: {user && blog && user.username === blog.author_username ? "YES" : "NO"} | IsAdmin: {isAdmin ? "YES" : "NO"}
      </div>
    </div>
  );
}
