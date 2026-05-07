import mongoose, { Schema } from "mongoose";
import {
  CHANNELS,
  GENDER,
  PROVIDERS,
  STATUS,
  SYSTEM_ROLES,
} from "../../common/constants.js";

const userSchema = new Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
      minLength: [3, "minimum lengtth must be 3 chars"],
      maxLength: [50, "max lengtth must be 50 chars"],
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
      minLength: [3, "minimum lengtth must be 3 chars"],
      maxLength: [50, "max lengtth must be 50 chars"],
    },
    email: {
      type: String,
      index: {
        name: "idx_email_unique",
        unique: true,
      },
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      enum: Object.values(GENDER),
      default: "male",
    },
    role: {
      type: String,
      enum: Object.values(SYSTEM_ROLES),
      default: "user",
    },
    status: {
      type: String,
      enum: Object.values(STATUS),
      default: "active",
    },
    phoneNumber: {
      type: String,
    },
    provider: {
      type: String,
      enum: Object.values(PROVIDERS),
      default: PROVIDERS.system,
    },
    googleId: {
      type: String,
      index: {
        name: "idx_googleID_unique",
        unique: true,
      },
    },

    profilePhoto: {
      type: String,
      default: "",
    },
    isEmailVerified:{
      type:Boolean,
      default:false,
    },
    otps:[
      {
        value:{
          type:Number,
          required:true,
        },
        expiresAt:Date,
        channel:{
          type:String,
          enum:Object.values(CHANNELS),
          default:"email"
        }
      }
    ]
  },
  {
    toJSON: { getters: true },
    toObject: { getters: true },
    timestamps: true,
  },
);

userSchema.virtual("full name").get(function () {
  return this.firstName + " " + this.lastName;
});
export const User = mongoose.models.User || mongoose.model("user", userSchema);
