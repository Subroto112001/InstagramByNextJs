import bcrypt from "bcryptjs";
import mongoose, { Schema, model, models } from "mongoose";

interface UserTypes {
  email: string;
  password: string;
  _id?: mongoose.Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}
const userSchema = new Schema<UserTypes>(
  {
    email: {
      type: String,
      require: true,
      unique: true,
    },
    password: {
      type: String,
      require: true,
    },
  },
  {
    timestamps: true,
  }
);

userSchema.pre("save", async function (next) {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 8);
  }
  next();
});

const User = models.User || model<UserTypes>("User", userSchema);
export default User;