import mongoose from "mongoose";
import slugify from "slugify";

const authSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    trim: true,
  },
  role: {
    type: String,
    enum: ["admin", "user"],
    default: "user",
  },
  slug: {
    type: String,
    unique: true,
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  Image: {
    type: String,
    default:
      "https://res.cloudinary.com/dz1qj3x8h/image/upload/v1735681234/avatars/avatar-1.png",
  },
});

// ✅ Auto-generate slug from username before saving
authSchema.pre("save", function (next) {
  if (this.isModified("username") || !this.slug) {
    this.slug = slugify(this.username, { lower: true, strict: true });
  }
  next();
});

const Auth = mongoose.model("Auth", authSchema);
export default Auth;
