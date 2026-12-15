
import mongoose from "mongoose";
import mongooseDelete from "mongoose-delete";

const CategorySchema = new mongoose.Schema(
  {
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

    image: {
      type: String,
      required: true,
      trim: true,
    },

    // null = Main Category
    // ObjectId = Subcategory
    parentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      default: null,
    },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },

    sortOrder: {
      type: Number,
      default: 1,
      min: 1,
    },
  },
  {
    timestamps: true,
  }
);

// Soft delete plugin
CategorySchema.plugin(mongooseDelete, {
  deletedAt: true,
  deletedBy: true,
  overrideMethods: "all",
});

// Indexes
CategorySchema.index({ parentId: 1 });
CategorySchema.index({ status: 1 });
CategorySchema.index({ sortOrder: 1 });
CategorySchema.index({ name: 1 });

export default mongoose.models.Category ||
  mongoose.model("Category", CategorySchema);
