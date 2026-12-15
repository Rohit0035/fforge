
import mongoose from "mongoose";
import mongooseDelete from "mongoose-delete";

const EnquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    phone: {
      type: String,
      trim: true,
      default: "",
    },

    company: {
      type: String,
      trim: true,
    },

    serviceInterested: {
      type: String,
      trim: true,
    },

    estimateBudget: {
      type: String,
      trim: true,
    },

    projectDetails: {
      type: String,
      trim: true,
    },

    status: {
      type: String,
      enum: ["new", "read", "done"],
      default: "new",
    },
  },
  { timestamps: true }
);

EnquirySchema.plugin(mongooseDelete, {
  deletedAt: true,
  deletedBy: true,
  overrideMethods: "all",
});

EnquirySchema.index({ email: 1 });
EnquirySchema.index({ status: 1 });
EnquirySchema.index({ createdAt: -1 });

export default mongoose.models.Enquiry ||
  mongoose.model("Enquiry", EnquirySchema);
