import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true, trim: true, maxlength: 200 },
    slug:        { type: String, unique: true },
    description: { type: String, required: true },
    content:     { type: String, required: true },
    imageUrls:   { type: [String], default: [] },
    videoUrls:   { type: [String], default: [] },
    authorRef:   { type: String, required: true },
    authorName:  { type: String, default: '' },
    authorAvatar:{ type: String, default: '' },
    category: {
      type: String,
      enum: ['travel', 'kumbh', 'pilgrimage', 'tips', 'food', 'culture', 'other'],
      default: 'other',
    },
    tags:        { type: [String], default: [] },
    published:   { type: Boolean, default: true },
    viewCount:   { type: Number, default: 0 },
    // SEO
    metaDescription: { type: String, default: '' },
  },
  { timestamps: true }
);

// Auto-generate slug from title
blogSchema.pre('save', function (next) {
  if (this.isModified('title') || !this.slug) {
    this.slug =
      this.title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-') +
      '-' +
      Date.now();
  }
  next();
});

blogSchema.index({ slug: 1 });
blogSchema.index({ authorRef: 1 });
blogSchema.index({ published: 1, createdAt: -1 });
blogSchema.index({ category: 1 });

const Blog = mongoose.model('Blog', blogSchema);
export default Blog;