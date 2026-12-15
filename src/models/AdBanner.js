
import mongoose from "mongoose";
import mongooseDelete from "mongoose-delete";

const AdBannerSchema = new mongoose.Schema(
  {
    image: {
      type: String,
      required: true,
      trim: true,
    },

    link: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },

    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

AdBannerSchema.plugin(mongooseDelete, {
  deletedAt: true,
  deletedBy: true,
  overrideMethods: "all",
});

AdBannerSchema.index({ status: 1 });
AdBannerSchema.index({ order: 1 });

export default mongoose.models.AdBanner ||
  mongoose.model("AdBanner", AdBannerSchema);
