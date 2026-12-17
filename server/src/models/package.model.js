import mongoose, { Schema } from "mongoose";

const packageSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Package name is required"],
      trim: true,
      unique: true,
    },
    tagline: {
      type: String,
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },
    features: {
      type: [String],
      default: [],
    },
    isPopular: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export const Package = mongoose.model("Package", packageSchema);
