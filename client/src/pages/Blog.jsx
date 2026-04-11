import { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FiSearch, FiArrowRight, FiCalendar, FiEye, FiPlus, FiTag } from 'react-icons/fi';

const CATEGORIES = ['all', 'travel', 'kumbh', 'pilgrimage', 'tips', 'food', 'culture', 'other'];
const CAT_ICONS = {
  travel: '✈️', kumbh: '🏛️', pilgrimage: '🛕', tips: '💡',
  food: '🍽️', culture: '🎭', other: '📝', all: '🌐',
};

const PAGE_LIMIT = 12;

export default function Blog() {
  const { currentUser } = useSelector((s) => s.user);
  const location = useLocation();
  const navigate = useNavigate();

  const [blogs, setBlogs]     = useState([]);
  const [total, setTotal]     = useState(0);
  const [loading, setLoading] = useState(false);
  const [startIndex, setStartIndex] = useState(0);

  const params = new URLSearchParams(location.search);
  const category   = params.get('category')   || 'all';
  const searchTerm = params.get('searchTerm') || '';

  const fetchBlogs = useCallback(async (catVal, searchVal, start, append = false) => {
    setLoading(true);
    try {
      const q = new URLSearchParams({ limit: PAGE_LIMIT, startIndex: start });
      if (catVal !== 'all') q.set('category', catVal);
      if (searchVal) q.set('searchTerm', searchVal);
      const res = await fetch(`/api/blog/get?${q}`);
      const data = await res.json();
      if (res.ok) {
        setBlogs((p) => append ? [...p, ...(data.blogs || [])] : (data.blogs || []));
        setTotal(data.total || 0);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setStartIndex(0);
    fetchBlogs(category, searchTerm, 0);
  }, [category, searchTerm, fetchBlogs]);

  const setParam = (key, value) => {
    const p = new URLSearchParams(location.search);
    if (!value || value === 'all') p.delete(key);
    else p.set(key, value);
    if (key !== 'searchTerm') p.delete('startIndex');
    navigate(`/blog?${p.toString()}`);
  };

  const loadMore = () => {
    const next = startIndex + PAGE_LIMIT;
    setStartIndex(next);
    fetchBlogs(category, searchTerm, next, true);
  };

  const formatDate = (d) =>
    new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-14 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Travel Stories & Tips</h1>
          <p className="text-orange-100 text-lg mb-8">Insights, guides and real experiences from Kumbh pilgrims</p>

          {/* Search */}
          <div className="relative max-w-md mx-auto">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search articles…"
              defaultValue={searchTerm}
              onKeyDown={(e) => e.key === 'Enter' && setParam('searchTerm', e.target.value)}
              onBlur={(e) => setParam('searchTerm', e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl text-gray-800 shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
            />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setParam('category', c)}
              className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition ${
                category === c
                  ? 'bg-orange-500 text-white shadow-md'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-orange-300'
              }`}
            >
              {CAT_ICONS[c]} {c}
            </button>
          ))}

          {currentUser && (
            <Link
              to="/blog/create"
              className="ml-auto flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow hover:shadow-md transition"
            >
              <FiPlus /> Write Post
            </Link>
          )}
        </div>

        {/* Results count */}
        {!loading && (
          <p className="text-sm text-gray-500 mb-6">
            {total} article{total !== 1 ? 's' : ''}{category !== 'all' ? ` in "${category}"` : ''}{searchTerm ? ` matching "${searchTerm}"` : ''}
          </p>
        )}

        {/* Grid */}
        {loading && blogs.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-md animate-pulse">
                <div className="h-48 bg-gray-200 rounded-t-2xl" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-200 rounded w-full" />
                  <div className="h-3 bg-gray-200 rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : blogs.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-md">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No articles found</h3>
            <p className="text-gray-500 mb-6">Be the first to share your experience!</p>
            {currentUser && (
              <Link to="/blog/create" className="bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-600 transition">
                Write First Post
              </Link>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs.map((blog, i) => (
                <motion.div
                  key={blog._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (i % PAGE_LIMIT) * 0.05 }}
                >
                  <BlogCard blog={blog} formatDate={formatDate} />
                </motion.div>
              ))}
            </div>

            {blogs.length < total && (
              <div className="text-center mt-10">
                <button
                  onClick={loadMore}
                  disabled={loading}
                  className="bg-white text-orange-500 border border-orange-200 px-8 py-3 rounded-xl font-semibold shadow hover:shadow-md transition disabled:opacity-60"
                >
                  {loading ? 'Loading…' : `Load More (${total - blogs.length} remaining)`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function BlogCard({ blog, formatDate }) {
  return (
    <Link to={`/blog/${blog.slug}`} className="block group">
      <article className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden h-full flex flex-col">
        <div className="relative h-48 bg-gray-100 overflow-hidden">
          {blog.imageUrls?.[0] ? (
            <img
              src={blog.imageUrls[0]}
              alt={blog.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-5xl">
              {CAT_ICONS[blog.category] || '📝'}
            </div>
          )}
          <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs px-2.5 py-1 rounded-full capitalize font-medium">
            {blog.category}
          </span>
        </div>

        <div className="flex-1 flex flex-col p-5">
          <h2 className="font-bold text-gray-800 text-base leading-snug line-clamp-2 mb-2 group-hover:text-orange-600 transition-colors">
            {blog.title}
          </h2>

          <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-1">{blog.description}</p>

          {blog.tags?.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {blog.tags.slice(0, 3).map((t) => (
                <span key={t} className="text-xs bg-orange-50 text-orange-600 px-2 py-0.5 rounded-full">#{t}</span>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between text-xs text-gray-400 pt-3 border-t border-gray-100">
            <div className="flex items-center gap-2">
              {blog.authorAvatar && (
                <img src={blog.authorAvatar} alt="" className="w-5 h-5 rounded-full object-cover" />
              )}
              <span>{blog.authorName || 'Anonymous'}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1"><FiCalendar size={10} /> {formatDate(blog.createdAt)}</span>
              <span className="flex items-center gap-1"><FiEye size={10} /> {blog.viewCount || 0}</span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}