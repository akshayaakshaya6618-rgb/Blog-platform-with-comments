import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { HiOutlineArrowLeft, HiOutlineSave, HiOutlineTrash } from 'react-icons/hi';
import blogService from '../services/blog.service';
import Loader from '../components/Loader';
import toast from 'react-hot-toast';

const UNSPLASH_PRESETS = [
  { name: 'Tech Workspace', url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80' },
  { name: 'AI & Robotics', url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80' },
  { name: 'Coding Code', url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80' },
  { name: 'Desk setup', url: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&w=1200&q=80' },
  { name: 'Design / Creative', url: 'https://images.unsplash.com/photo-1541462608141-2ffb14df0862?auto=format&fit=crop&w=1200&q=80' },
];

const EditBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Form Fields
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [status, setStatus] = useState('published');

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [categoriesRes, blogRes] = await Promise.all([
          blogService.getCategories(),
          blogService.getOne(id),
        ]);
        
        setCategories(categoriesRes.data.categories || categoriesRes.data);
        
        const { blog } = blogRes.data;
        setTitle(blog.title);
        setContent(blog.content);
        setExcerpt(blog.excerpt || '');
        setCategoryId(blog.categoryId);
        setCoverImage(blog.coverImage);
        setTagsInput(blog.tags ? blog.tags.join(', ') : '');
        setStatus(blog.status);
      } catch (err) {
        console.error('Failed to load edit data:', err);
        toast.error('Failed to fetch article details');
        navigate('/dashboard/posts');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error('Title is required');
      return;
    }
    if (!content.trim() || content === '<p><br></p>') {
      toast.error('Content is required');
      return;
    }

    try {
      setSaving(true);
      const tags = tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t.length > 0);

      const postData = {
        title: title.trim(),
        content: content.trim(),
        excerpt: excerpt.trim() || title.trim(),
        coverImage,
        categoryId,
        tags,
        status,
      };

      await blogService.update(id, postData);
      toast.success('Article updated successfully!');
      navigate(`/blogs/${id}`);
    } catch (error) {
      const msg = error.response?.data?.error || 'Failed to update article';
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  const quillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['link', 'code-block'],
      ['clean'],
    ],
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <Loader size="lg" text="Loading details..." />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="btn-ghost text-sm font-semibold gap-1.5 hover:text-primary-600 dark:hover:text-primary-400"
        >
          <HiOutlineArrowLeft className="w-4 h-4" />
          Cancel
        </button>
        <h1 className="text-2xl font-bold text-dark-900 dark:text-white">Edit Post</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Main Info */}
          <div className="md:col-span-2 space-y-6">
            <div className="card p-6 space-y-4">
              {/* Title */}
              <div>
                <label className="block text-sm font-semibold text-dark-800 dark:text-dark-200 mb-1.5">
                  Post Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter a catchy title..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white text-lg font-bold"
                />
              </div>

              {/* Excerpt */}
              <div>
                <label className="block text-sm font-semibold text-dark-800 dark:text-dark-200 mb-1.5">
                  Short Excerpt
                </label>
                <textarea
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="Brief summary of the article..."
                  rows={2}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white text-sm"
                />
              </div>

              {/* Content Editor */}
              <div>
                <label className="block text-sm font-semibold text-dark-800 dark:text-dark-200 mb-1.5">
                  Body Content
                </label>
                <div className="prose prose-primary max-w-none dark:prose-invert">
                  <ReactQuill
                    theme="snow"
                    value={content}
                    onChange={setContent}
                    modules={quillModules}
                    placeholder="Write your story here..."
                    className="editor-quill bg-white dark:bg-dark-900 rounded-2xl border border-gray-200 dark:border-dark-800 overflow-hidden"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Settings Sidebar */}
          <div className="space-y-6">
            <div className="card p-6 space-y-4">
              {/* Category */}
              <div>
                <label className="block text-sm font-semibold text-dark-800 dark:text-dark-200 mb-1.5">
                  Category
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white text-sm"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.icon} {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-semibold text-dark-800 dark:text-dark-200 mb-1.5">
                  Tags (comma separated)
                </label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="react, webdev, design"
                  className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white text-sm"
                />
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-semibold text-dark-800 dark:text-dark-200 mb-1.5">
                  Status
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setStatus('published')}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                      status === 'published'
                        ? 'bg-primary-600 border-primary-600 text-white shadow-sm'
                        : 'bg-white dark:bg-dark-900 border-gray-200 dark:border-dark-800 text-dark-700 dark:text-dark-300'
                    }`}
                  >
                    Publish
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatus('draft')}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                      status === 'draft'
                        ? 'bg-primary-600 border-primary-600 text-white shadow-sm'
                        : 'bg-white dark:bg-dark-900 border-gray-200 dark:border-dark-800 text-dark-700 dark:text-dark-300'
                    }`}
                  >
                    Draft
                  </button>
                </div>
              </div>
            </div>

            {/* Cover Image Settings */}
            <div className="card p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-dark-800 dark:text-dark-200 mb-1.5">
                  Cover Image URL
                </label>
                <input
                  type="url"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-dark-500 dark:text-dark-400 mb-1.5">
                  Or pick a beautiful preset:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {UNSPLASH_PRESETS.map((preset) => (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => setCoverImage(preset.url)}
                      className={`text-left p-1 rounded-lg border text-[10px] truncate transition-all ${
                        coverImage === preset.url
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/20 text-primary-600 dark:text-primary-400 font-bold'
                          : 'border-gray-200 dark:border-dark-800 hover:bg-gray-50 dark:hover:bg-dark-900 text-dark-600 dark:text-dark-400'
                      }`}
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>
              </div>

              {coverImage && (
                <div className="aspect-[16/9] overflow-hidden rounded-xl border border-gray-100 dark:border-dark-800">
                  <img
                    src={coverImage}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <button
              type="submit"
              disabled={saving}
              className="btn-primary w-full py-3 rounded-2xl flex items-center justify-center gap-2 font-semibold shadow-md"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EditBlog;
