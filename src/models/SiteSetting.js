
import mongoose from "mongoose";
import mongooseDelete from "mongoose-delete";

const SiteSettingSchema = new mongoose.Schema(
  {
    company: {
      companyName: {
        type: String,
        trim: true,
        default: "",
        maxlength: 120,
      },
      tagline: {
        type: String,
        trim: true,
        default: "",
        maxlength: 160,
      },
    },

    contact: {
      phone: {
        type: String,
        trim: true,
        default: "",
        maxlength: 40,
      },
      email: {
        type: String,
        trim: true,
        lowercase: true,
        default: "",
        maxlength: 160,
      },
      addressLine1: {
        type: String,
        trim: true,
        default: "",
        maxlength: 160,
      },
      addressLine2: {
        type: String,
        trim: true,
        default: "",
        maxlength: 160,
      },
      city: {
        type: String,
        trim: true,
        default: "",
        maxlength: 80,
      },
      postcode: {
        type: String,
        trim: true,
        default: "",
        maxlength: 20,
      },
      country: {
        type: String,
        trim: true,
        default: "",
        maxlength: 80,
      },
    },

    socialLinks: {
      linkedin: {
        type: String,
        trim: true,
        default: "",
        maxlength: 300,
      },
      facebook: {
        type: String,
        trim: true,
        default: "",
        maxlength: 300,
      },
      twitter: {
        type: String,
        trim: true,
        default: "",
        maxlength: 300,
      },
      instagram: {
        type: String,
        trim: true,
        default: "",
        maxlength: 300,
      },
    },

    footer: {
      footerDescription: {
        type: String,
        trim: true,
        default: "",
        maxlength: 400,
      },
      copyrightLine: {
        type: String,
        trim: true,
        default: "",
        maxlength: 200,
      },
    },
  },
  {
    timestamps: true,
  }
);

SiteSettingSchema.plugin(mongooseDelete, {
  deletedAt: true,
  deletedBy: true,
  overrideMethods: "all",
});

export default mongoose.models.SiteSetting ||
  mongoose.model("SiteSetting", SiteSettingSchema);
