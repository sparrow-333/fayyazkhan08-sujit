import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FiCamera, FiUpload, FiX, FiArrowLeft } from 'react-icons/fi';

const CATEGORIES = ['travel', 'kumbh', 'pilgrimage', 'tips', 'food', 'culture', 'other'];
const SIZE_LIMIT_IMG   = 5  * 1024 * 1024; // 5 MB
const SIZE_LIMIT_VIDEO = 50 * 1024 * 1024; // 50 MB

const BLANK = {
  title: '', description: '', content: '', category: 'other',
  tags: '', imageUrls: [], videoUrls: [], published: true,
};

export default function CreateBlog() {
  const { id }         = useParams();          // present when editing
  const navigate       = useNavigate();
  const { currentUser } = useSelector((s) => s.user);

  const [form, setForm]       = useState(BLANK);
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const imgRef   = useRef(null);
  const videoRef = useRef(null);

  // Redirect if not logged in
  useEffect(() => {
    if (!currentUser) navigate('/sign-in');
  }, [currentUser, navigate]);

  // Pre-fill when editing
  useEffect(() => {
    if (!id) return;
    (async () => {
      // fetch by id via admin route — fall back to slug won't work here;
      // we use the user's blog list to find matching id
      const res = await fetch('/api/blog/my', { credentials: 'include' });
      const data = await res.json();
      if (!res.ok) return;
      const post = data.find((b) => b._id === id);
      if (!post) return;
      // Fetch full post
      const fullRes = await fetch(`/api/blog/get/${post.slug}`);
      const full = await fullRes.json();
      if (fullRes.ok) {
        setForm({
          title: full.title || '',
          description: full.description || '',
          content: full.content || '',
          category: full.category || 'other',
          tags: (full.tags || []).join(', '),
          imageUrls: full.imageUrls || [],
          videoUrls: full.videoUrls || [],
          published: full.published !== false,
        });
      }
    })();
  }, [id]);

  const set = (key, value) => setForm((p) => ({ ...p, [key]: value }));

  const toBase64 = (file) =>
    new Promise((res, rej) => {
      const r = new FileReader();
      r.onload  = () => res(r.result);
      r.onerror = rej;
      r.readAsDataURL(file);
    });

  const handleMedia = async (e, type) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    const limit = type === 'image' ? SIZE_LIMIT_IMG : SIZE_LIMIT_VIDEO;
    const oversize = files.find((f) => f.size > limit);
    if (oversize) {
      setError(`${oversize.name} exceeds ${type === 'image' ? '5MB' : '50MB'} limit`);
      return;
    }
    setUploading(true);
    try {
      const urls = await Promise.all(files.map(toBase64));
      if (type === 'image') set('imageUrls', [...form.imageUrls, ...urls].slice(0, 6));
      else set('videoUrls', [...form.videoUrls, ...urls].slice(0, 2));
    } catch {
      setError('Media processing failed. Try again.');
    } finally {
      setUploading(false);
    }
  };

  const removeMedia = (type, idx) => {
    if (type === 'image') set('imageUrls', form.imageUrls.filter((_, i) => i !== idx));
    else set('videoUrls', form.videoUrls.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.title.trim())   { setError('Title is required'); return; }
    if (!form.content.trim()) { setError('Content is required'); return; }

    const payload = {
      ...form,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
    };

    setLoading(true);
    try {
      const url    = id ? `/api/blog/update/${id}` : '/api/blog/create';
      const method = 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed');
      navigate(`/blog/${data.slug}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50">
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-10 px-4">
        <div className="max-w-3xl mx-auto">
          <button onClick={() => navigate('/blog')} className="flex items-center gap-2 text-orange-100 hover:text-white mb-4 text-sm">
            <FiArrowLeft /> Back to Blog
          </button>
          <h1 className="text-3xl font-bold">{id ? 'Edit Post' : 'Write a New Post'}</h1>
          <p className="text-orange-100 mt-1">Share your Kumbh journey, tips, and experiences</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-10">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm">{error}</div>
          )}

          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Title *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => set('title', e.target.value)}
              required maxLength={200}
              placeholder="A compelling headline for your post…"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 bg-white text-gray-800"
            />
            <p className="text-xs text-gray-400 mt-1">{form.title.length}/200</p>
          </div>

          {/* Category */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Category</label>
              <select
                value={form.category}
                onChange={(e) => set('category', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 bg-white text-gray-800"
              >
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Visibility</label>
              <select
                value={form.published ? 'published' : 'draft'}
                onChange={(e) => set('published', e.target.value === 'published')}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 bg-white text-gray-800"
              >
                <option value="published">✅ Published</option>
                <option value="draft">📝 Draft</option>
              </select>
            </div>
          </div>

          {/* Description / Excerpt */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Excerpt / Summary *</label>
            <textarea
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              required rows={2}
              placeholder="A short summary shown on the blog listing (also used for SEO meta description)…"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 bg-white text-gray-800 resize-none"
            />
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Content *</label>
            <textarea
              value={form.content}
              onChange={(e) => set('content', e.target.value)}
              required rows={14}
              placeholder="Write your full article here…"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 bg-white text-gray-800 resize-y min-h-[200px]"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Tags (comma-separated)</label>
            <input
              type="text"
              value={form.tags}
              onChange={(e) => set('tags', e.target.value)}
              placeholder="kumbh, prayagraj, pilgrimage"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 bg-white text-gray-800"
            />
          </div>

          {/* Images */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Cover & Gallery Images (max 6, up to 5MB each)</label>
            <div className="flex flex-wrap gap-3">
              {form.imageUrls.map((url, i) => (
                <div key={i} className="relative w-24 h-20 group">
                  <img src={url} alt="" className="w-full h-full object-cover rounded-xl" />
                  {i === 0 && (
                    <span className="absolute bottom-0 left-0 right-0 text-center bg-black/50 text-white text-xs py-0.5 rounded-b-xl">Cover</span>
                  )}
                  <button type="button" onClick={() => removeMedia('image', i)}
                    className="absolute -top-1.5 -right-1.5 bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                    <FiX size={10} />
                  </button>
                </div>
              ))}
              {form.imageUrls.length < 6 && (
                <button type="button" onClick={() => imgRef.current.click()}
                  className="w-24 h-20 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-400 hover:border-orange-400 hover:text-orange-400 transition gap-1">
                  <FiCamera size={20} />
                  <span className="text-xs">Add Photo</span>
                </button>
              )}
            </div>
            <input ref={imgRef} type="file" accept="image/*" multiple hidden onChange={(e) => handleMedia(e, 'image')} />
          </div>

          {/* Videos */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Videos (max 2, up to 50MB each)</label>
            <div className="flex flex-wrap gap-3">
              {form.videoUrls.map((url, i) => (
                <div key={i} className="relative group">
                  <video src={url} className="w-32 h-20 object-cover rounded-xl" />
                  <button type="button" onClick={() => removeMedia('video', i)}
                    className="absolute -top-1.5 -right-1.5 bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                    <FiX size={10} />
                  </button>
                </div>
              ))}
              {form.videoUrls.length < 2 && (
                <button type="button" onClick={() => videoRef.current.click()}
                  className="w-32 h-20 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-400 hover:border-orange-400 hover:text-orange-400 transition gap-1">
                  <FiUpload size={20} />
                  <span className="text-xs">Add Video</span>
                </button>
              )}
            </div>
            <input ref={videoRef} type="file" accept="video/*" multiple hidden onChange={(e) => handleMedia(e, 'video')} />
            {uploading && <p className="text-xs text-orange-500 mt-1">Processing media…</p>}
          </div>

          {/* Submit */}
          <div className="flex gap-4 pt-2">
            <button type="button" onClick={() => navigate('/blog')}
              className="flex-1 border border-gray-200 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-50 transition">
              Cancel
            </button>
            <button type="submit" disabled={loading || uploading}
              className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition disabled:opacity-60">
              {loading ? (id ? 'Saving…' : 'Publishing…') : (id ? 'Save Changes' : 'Publish Post')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}