import mongoose from "mongoose";
import mongooseDelete from "mongoose-delete";

const UserSchema = new mongoose.Schema(
  {
    //AUTH
    fullName: String,
    email: {
      type: String,
      unique: true,
    },
    password: String,
    
    role: {
      type: String
    },

    provider: {
      type: String,
      default: "credentials",
    },
    
    //RESET PASSWORD
    resetPasswordToken: {
      type: String,
    },

    resetPasswordExpire: {
      type: Date,
    },
  },
  { timestamps: true }
);

UserSchema.plugin(mongooseDelete, { 
  deletedAt: true, 
  deletedBy: true, 
  overrideMethods: "all" 
});

export default mongoose.models.User ||
  mongoose.model("User", UserSchema);