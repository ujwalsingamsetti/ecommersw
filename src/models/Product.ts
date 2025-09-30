import mongoose, { Document, Schema } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  description: string;
  shortDescription: string;
  price: number;
  comparePrice?: number;
  sku: string;
  category: mongoose.Types.ObjectId;
  subcategory?: mongoose.Types.ObjectId;
  brand: string;
  images: Array<{
    url: string;
    alt: string;
    isPrimary: boolean;
  }>;
  variants: Array<{
    name: string;
    value: string;
    price?: number;
    stock: number;
    sku: string;
  }>;
  specifications: Array<{
    name: string;
    value: string;
  }>;
  tags: string[];
  isActive: boolean;
  isFeatured: boolean;
  stock: number;
  lowStockThreshold: number;
  weight?: number;
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
  seoTitle?: string;
  seoDescription?: string;
  averageRating: number;
  totalReviews: number;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  shortDescription: { type: String, required: true, maxlength: 200 },
  price: { type: Number, required: true, min: 0 },
  comparePrice: { type: Number, min: 0 },
  sku: { type: String, required: true, unique: true },
  category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
  subcategory: { type: Schema.Types.ObjectId, ref: 'Category' },
  brand: { type: String, required: true },
  images: [{
    url: { type: String, required: true },
    alt: { type: String, required: true },
    isPrimary: { type: Boolean, default: false }
  }],
  variants: [{
    name: { type: String, required: true },
    value: { type: String, required: true },
    price: Number,
    stock: { type: Number, required: true, min: 0 },
    sku: { type: String, required: true }
  }],
  specifications: [{
    name: { type: String, required: true },
    value: { type: String, required: true }
  }],
  tags: [String],
  isActive: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  stock: { type: Number, required: true, min: 0 },
  lowStockThreshold: { type: Number, default: 10 },
  weight: Number,
  dimensions: {
    length: Number,
    width: Number,
    height: Number
  },
  seoTitle: String,
  seoDescription: String,
  averageRating: { type: Number, default: 0, min: 0, max: 5 },
  totalReviews: { type: Number, default: 0 },
}, {
  timestamps: true,
});

ProductSchema.index({ name: 'text', description: 'text', tags: 'text' });
ProductSchema.index({ category: 1, isActive: 1 });
ProductSchema.index({ price: 1 });
ProductSchema.index({ averageRating: -1 });
ProductSchema.index({ createdAt: -1 });
ProductSchema.index({ sku: 1 });

export default mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);