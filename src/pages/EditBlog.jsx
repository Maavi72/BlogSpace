import { useState, useEffect, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Image, Save, X } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import { getBlog, getCategories, updateBlog } from "../services/api";

export default function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token, user } = useContext(AuthContext);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  
  useEffect(() => {
    getBlog(id)
      .then((data) => {
        setTitle(data.title);
        setContent(data.content);
        setCategory(data.category || "");
        setImage(data.image);

        
        if (user && data.author_username && user.username !== data.author_username) {
          console.warn("User is not the author");
          
        }
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load blog.");
      });
  }, [id, user]);

  
  useEffect(() => {
    getCategories()
      .then((data) => setCategories(data))
      .catch((err) => console.error(err));
  }, []);

  
  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      alert("You must be logged in to edit.");
      return;
    }
    if (!title || !content) {
      alert("Title and content are required.");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      if (category) formData.append("category", category);
      if (imageFile) formData.append("image", imageFile);

      await updateBlog(id, formData, token);

      navigate(`/blog/${id}`);
    } catch (err) {
      console.error(err);
      alert("Failed to update blog. You may not have permission.");
    } finally {
      setLoading(false);
    }
  };

  if (error) {
    return <div className="p-8 text-center text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {}
          <div className="bg-slate-900 px-8 py-6 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-white">Edit Blog</h1>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => navigate(`/blog/${id}`)}
                className="text-slate-300 hover:text-white px-4 py-2 rounded-full font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-500 text-white px-6 py-2 rounded-full font-medium transition-colors disabled:opacity-50"
              >
                <Save size={18} />
                <span>{loading ? "Updating..." : "Update"}</span>
              </button>
            </div>
          </div>

          <div className="p-8 md:p-12 space-y-8">
            {}
            <div className="relative group">
              <div
                className={`w-full h-64 rounded-xl border-2 border-dashed border-slate-300 
                  flex flex-col items-center justify-center cursor-pointer
                  transition-colors hover:border-primary-500 hover:bg-slate-50
                  ${image ? "border-none" : ""}`}
              >
                {image ? (
                  <>
                    <img
                      src={image}
                      alt="Preview"
                      className="w-full h-full object-cover rounded-xl"
                    />
                    <button
                      onClick={() => {
                        setImage(null);
                        setImageFile(null);
                      }}
                      className="absolute top-4 right-4 bg-white/90 p-2 rounded-full text-slate-600 hover:text-red-500 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={20} />
                    </button>
                  </>
                ) : (
                  <label className="flex flex-col items-center cursor-pointer w-full h-full justify-center">
                    <div className="bg-slate-100 p-4 rounded-full mb-4 group-hover:bg-primary-50 transition-colors">
                      <Image size={32} className="text-slate-400 group-hover:text-primary-500" />
                    </div>
                    <span className="text-lg font-medium text-slate-600 group-hover:text-primary-600">
                      Add a cover image
                    </span>
                    <span className="text-sm text-slate-400 mt-2">
                      Click to upload or drag and drop
                    </span>
                    <input
                      type="file"
                      className="hidden"
                      onChange={handleImageChange}
                      accept="image/*"
                    
                    />
                  </label>
                )}
              </div>
            </div>

            {}
            <div>
              <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-4xl md:text-5xl font-bold text-slate-800 placeholder-slate-300 border-none focus:ring-0 p-0 bg-transparent"
              />
            </div>

            {}
            <div>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="block w-full md:w-1/3 rounded-lg border-slate-200 text-slate-600 focus:border-primary-500 focus:ring-primary-500"
              >
                <option value="">Select a category...</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {}
            <div className="min-h-[300px]">
              <textarea
                placeholder="Tell your story..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full h-full min-h-[400px] text-lg text-slate-600 placeholder-slate-300 border-none focus:ring-0 p-0 bg-transparent resize-y leading-relaxed"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
