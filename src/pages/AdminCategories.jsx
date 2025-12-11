
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import {
  fetchCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../services/categoryService";
import ConfirmModal from "../components/ConfirmModal";

export default function AdminCategories() {
  const { user, token } = useContext(AuthContext);

  
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [nameInput, setNameInput] = useState("");
  const [adding, setAdding] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toDeleteId, setToDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  
  async function loadCategories() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCategories(token);
      setCategories(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load categories.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    
    loadCategories();
    
  }, []);

  
  const handleAdd = async (e) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    setAdding(true);
    try {
      const created = await createCategory(nameInput.trim(), token);
      setCategories((c) => [created, ...c]);
      setNameInput("");
    } catch (err) {
      console.error(err);
      setError("Failed to create category.");
    } finally {
      setAdding(false);
    }
  };

  
  const startEdit = (cat) => {
    setEditingId(cat.id);
    setEditingName(cat.name);
  };

  
  const cancelEdit = () => {
    setEditingId(null);
    setEditingName("");
  };

  
  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingName.trim()) return;
    setSavingEdit(true);
    try {
      const updated = await updateCategory(editingId, editingName.trim(), token);
      setCategories((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
      cancelEdit();
    } catch (err) {
      console.error(err);
      setError("Failed to update category.");
    } finally {
      setSavingEdit(false);
    }
  };

  
  const askDelete = (id) => {
    setToDeleteId(id);
    setConfirmOpen(true);
  };

  
  const confirmDelete = async () => {
    if (!toDeleteId) return;
    setDeleting(true);
    try {
      await deleteCategory(toDeleteId, token);
      setCategories((prev) => prev.filter((c) => c.id !== toDeleteId));
      setConfirmOpen(false);
      setToDeleteId(null);
    } catch (err) {
      console.error(err);
      setError("Failed to delete category.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
          <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">Manage Categories</h1>
              <p className="text-sm text-slate-500 mt-1">
                Signed in as: <span className="font-medium text-slate-700">{user?.name || user?.username}</span>
              </p>
            </div>
            <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold uppercase tracking-wider">
              {user?.role || 'Admin'}
            </span>
          </div>

          <div className="p-8">
            {}
            <form onSubmit={handleAdd} className="flex gap-4 mb-8">
              <input
                className="flex-1 rounded-lg border-slate-300 focus:border-primary-500 focus:ring-primary-500 shadow-sm"
                placeholder="New category name"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
              />
              <button
                type="submit"
                className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={adding}
              >
                {adding ? "Adding..." : "Add Category"}
              </button>
            </form>

            {}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center">
                <span className="mr-2">⚠️</span> {error}
              </div>
            )}

            {}
            {loading ? (
              <div className="text-center py-12 text-slate-500">Loading categories...</div>
            ) : categories.length === 0 ? (
              <div className="text-center py-12 text-slate-500 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                No categories found. Add one above!
              </div>
            ) : (
              <div className="space-y-3">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    className="flex items-center justify-between bg-white p-4 rounded-lg border border-slate-200 hover:border-primary-200 hover:shadow-md transition-all group"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      {}
                      {editingId === cat.id ? (
                        <form onSubmit={handleSaveEdit} className="flex gap-2 items-center flex-1">
                          <input
                            className="flex-1 rounded border-slate-300 focus:border-primary-500 focus:ring-primary-500 py-1"
                            value={editingName}
                            onChange={(e) => setEditingName(e.target.value)}
                            autoFocus
                          />
                          <button
                            type="submit"
                            className="px-3 py-1 bg-primary-600 text-white rounded text-sm font-medium hover:bg-primary-700 transition-colors"
                            disabled={savingEdit}
                          >
                            Save
                          </button>

                          <button
                            type="button"
                            className="px-3 py-1 border border-slate-300 text-slate-600 rounded text-sm font-medium hover:bg-slate-50 transition-colors"
                            onClick={cancelEdit}
                          >
                            Cancel
                          </button>
                        </form>
                      ) : (
                        <>
                          <div className="h-8 w-8 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 font-bold text-sm">
                            {cat.name.charAt(0).toUpperCase()}
                          </div>
                          <span className="text-base font-medium text-slate-700">{cat.name}</span>
                          <span className="text-xs text-slate-400 font-mono bg-slate-100 px-2 py-1 rounded">ID: {cat.id}</span>
                        </>
                      )}
                    </div>

                    {}
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {editingId !== cat.id && (
                        <>
                          <button
                            onClick={() => startEdit(cat)}
                            className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-full transition-colors"
                            title="Edit"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /><path d="m15 5 4 4" /></svg>
                          </button>

                          <button
                            onClick={() => askDelete(cat.id)}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                            title="Delete"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></svg>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {}
      <ConfirmModal
        open={confirmOpen}
        title="Delete category"
        message="Are you sure you want to delete this category? This action cannot be undone."
        onConfirm={confirmDelete}
        onCancel={() => {
          setConfirmOpen(false);
          setToDeleteId(null);
        }}
        loading={deleting}
      />
    </div>
  );
}
