import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import {
  FiCalendar, FiEye, FiArrowLeft, FiEdit2, FiTrash2, FiTag,
} from 'react-icons/fi';

export default function BlogPost() {
  const { slug }   = useParams();
  const navigate   = useNavigate();
  const { currentUser } = useSelector((s) => s.user);

  const [blog, setBlog]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`/api/blog/get/${slug}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Post not found');
        setBlog(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [slug]);

  const handleDelete = async () => {
    if (!confirm('Delete this post permanently?')) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/blog/delete/${blog._id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (res.ok) navigate('/blog');
    } finally {
      setDeleting(false);
    }
  };

  const formatDate = (d) =>
    new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-orange-50">
      <div className="animate-spin w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full" />
    </div>
  );

  if (error) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-orange-50 text-center px-4">
      <div className="text-6xl mb-4">📭</div>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Post Not Found</h2>
      <p className="text-gray-500 mb-6">{error}</p>
      <Link to="/blog" className="bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-600 transition">
        Back to Blog
      </Link>
    </div>
  );

  const isOwner = currentUser && (blog.authorRef === currentUser._id || currentUser.role === 'admin');

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50">
      {/* Hero image */}
      {blog.imageUrls?.[0] && (
        <div className="w-full h-64 md:h-96 overflow-hidden">
          <img
            src={blog.imageUrls[0]}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Back */}
        <Link to="/blog" className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 transition mb-6 text-sm font-medium">
          <FiArrowLeft /> Back to Blog
        </Link>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Category + admin actions */}
          <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
            <span className="bg-orange-100 text-orange-600 text-sm px-3 py-1 rounded-full capitalize font-medium">
              {blog.category}
            </span>
            {isOwner && (
              <div className="flex gap-2">
                <Link
                  to={`/blog/edit/${blog._id}`}
                  className="flex items-center gap-1.5 text-sm text-gray-600 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition"
                >
                  <FiEdit2 size={13} /> Edit
                </Link>
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="flex items-center gap-1.5 text-sm text-red-500 border border-red-200 px-3 py-1.5 rounded-lg hover:bg-red-50 transition disabled:opacity-60"
                >
                  <FiTrash2 size={13} /> {deleting ? 'Deleting…' : 'Delete'}
                </button>
              </div>
            )}
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">{blog.title}</h1>

          {/* Meta */}
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-6 pb-6 border-b border-gray-200">
            <div className="flex items-center gap-2">
              {blog.authorAvatar && (
                <img src={blog.authorAvatar} alt="" className="w-8 h-8 rounded-full object-cover" />
              )}
              <span className="font-medium text-gray-700">{blog.authorName || 'Anonymous'}</span>
            </div>
            <span className="flex items-center gap-1"><FiCalendar size={12} /> {formatDate(blog.createdAt)}</span>
            <span className="flex items-center gap-1"><FiEye size={12} /> {blog.viewCount} views</span>
          </div>

          {/* Description */}
          {blog.description && (
            <p className="text-lg text-gray-600 font-medium mb-6 leading-relaxed">{blog.description}</p>
          )}

          {/* Content */}
          <div
            className="prose prose-lg max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap mb-8"
            style={{ lineHeight: '1.9' }}
          >
            {blog.content}
          </div>

          {/* Additional images */}
          {blog.imageUrls?.length > 1 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
              {blog.imageUrls.slice(1).map((url, i) => (
                <img
                  key={i}
                  src={url}
                  alt=""
                  className="w-full h-40 object-cover rounded-xl"
                  loading="lazy"
                />
              ))}
            </div>
          )}

          {/* Videos */}
          {blog.videoUrls?.length > 0 && (
            <div className="space-y-4 mb-8">
              {blog.videoUrls.map((url, i) => (
                <video key={i} src={url} controls className="w-full rounded-xl shadow" />
              ))}
            </div>
          )}

          {/* Tags */}
          {blog.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-6 border-t border-gray-200">
              <FiTag className="text-gray-400 mt-0.5" />
              {blog.tags.map((tag) => (
                <Link
                  key={tag}
                  to={`/blog?searchTerm=${tag}`}
                  className="bg-orange-50 text-orange-600 text-sm px-3 py-1 rounded-full hover:bg-orange-100 transition"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}
        </motion.article>
      </div>
    </div>
  );
}