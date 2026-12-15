
import mongoose from "mongoose";
import mongooseDelete from "mongoose-delete";

// Product specifications
const SpecificationSchema = new mongoose.Schema(
  {
    label: {
      type: String,
      required: true,
      trim: true,
    },
    value: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

// Product key features
const KeyFeatureSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { _id: false }
);

// SEO information
const SeoSchema = new mongoose.Schema(
  {
    metaTitle: {
      type: String,
      trim: true,
      default: "",
    },
    metaDescription: {
      type: String,
      trim: true,
      default: "",
    },
    keywords: {
      type: String,
      trim: true,
      default: "",
    },
    canonicalUrl: {
      type: String,
      trim: true,
      default: "",
    },
    ogTitle: {
      type: String,
      trim: true,
      default: "",
    },
    ogDescription: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { _id: false }
);

const ProductSchema = new mongoose.Schema(
  {
    // Basic information
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },

    sku: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    brand: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    shortDescription: {
      type: String,
      trim: true,
      default: "",
    },

    // Product references
    reference: {
      type: String,
      trim: true,
      default: "",
    },

    oemReference: {
      type: String,
      trim: true,
      default: "",
    },

    // Pricing and condition
    price: {
      type: Number,
      default: null,
      min: 0,
    },

    condition: {
      type: String,
      trim: true,
      default: "NEW",
    },

    // Availability and shipping
    availability: {
      type: String,
      trim: true,
      default: "",
    },

    leadTime: {
      type: String,
      trim: true,
      default: "",
    },

    shipping: {
      type: String,
      trim: true,
      default: "",
    },

    warranty: {
      type: String,
      trim: true,
      default: "",
    },

    // Product images
    productImages: {
      type: [String],
      default: [],
    },

    thumbnails: {
      type: [String],
      default: [],
    },

    // Technical specifications
    specifications: {
      type: [SpecificationSchema],
      default: [],
    },

    // Factory sealed information
    factorySealed: {
      type: Boolean,
      default: false,
    },

    sealedDescription: {
      type: [String],
      default: [],
    },

    // Additional product details
    additionalInformation: {
      type: String,
      trim: true,
      default: "",
    },

    // Key features
    keyFeatures: {
      type: [KeyFeatureSchema],
      default: [],
    },

    // SEO
    seo: {
      type: SeoSchema,
      default: () => ({}),
    },

    // Product status
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
ProductSchema.index({ name: 1 });
ProductSchema.index({ brand: 1 });
ProductSchema.index({ category: 1 });
ProductSchema.index({ status: 1 });
ProductSchema.index({ condition: 1 });
ProductSchema.index({ reference: 1 });
ProductSchema.index({ oemReference: 1 });

// Soft delete
ProductSchema.plugin(mongooseDelete, {
  deletedAt: true,
  deletedBy: true,
  overrideMethods: "all",
});

export default mongoose.models.Product ||
  mongoose.model("Product", ProductSchema);
