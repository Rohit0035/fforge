
import mongoose from "mongoose";
import mongooseDelete from "mongoose-delete";

const HeroSlideSchema = new mongoose.Schema(
  {
    label: {
      type: String,
      required: true,
      trim: true,
      maxlength: 20,
    },

    headline: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },

    subtext: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    image: {
      type: String,
      default: "",
      trim: true,
    },

    order: {
      type: Number,
      default: 0,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

HeroSlideSchema.plugin(mongooseDelete, {
  deletedAt: true,
  deletedBy: true,
  overrideMethods: "all",
});

HeroSlideSchema.index({ order: 1 });

export default mongoose.models.HeroSlide ||
  mongoose.model("HeroSlide", HeroSlideSchema);
