
import mongoose from "mongoose";
import mongooseDelete from "mongoose-delete";

const ReviewSchema = new mongoose.Schema(
  {
    // Basic information
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    rating: {
      type: String,
      required: true
    },

    review: {
      type: String,
      required: true,
      trim: true,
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
ReviewSchema.index({ rating: 1 });
ReviewSchema.index({ review: 1 });

// Soft delete
ReviewSchema.plugin(mongooseDelete, {
  deletedAt: true,
  deletedBy: true,
  overrideMethods: "all",
});

export default mongoose.models.Review ||
  mongoose.model("Review", ReviewSchema);
