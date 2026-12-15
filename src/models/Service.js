
import mongoose from "mongoose";
import mongooseDelete from "mongoose-delete";

const ServiceSchema = new mongoose.Schema(
  {
    serviceNumber: {
      type: String,
      required: true,
      trim: true,
    },

    title: {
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

    icon: {
      type: String,
      enum: ["cloud", "support", "network"],
      default: "network",
    },

    shortDescription: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    features: {
      type: [String],
      default: [],
    },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },

    image:{
      type: String
    }
  },
  {
    timestamps: true,
  }
);

// Indexes
ServiceSchema.index({ title: 1 });
ServiceSchema.index({ status: 1 });
ServiceSchema.index({ serviceNumber: 1 });

// Soft delete
ServiceSchema.plugin(mongooseDelete, {
  deletedAt: true,
  deletedBy: true,
  overrideMethods: "all",
});

export default mongoose.models.Service ||
  mongoose.model("Service", ServiceSchema);
