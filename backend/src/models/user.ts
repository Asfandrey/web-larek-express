import mongoose from "mongoose";
import validator from "validator";


interface IUserToken {
  token: string;
}

interface IUser {
  name: string;
  email: string;
  password: string;
  tokens: IUserToken[];
}

const tokenSchema = new mongoose.Schema<IUserToken>(
  {
    token: {
      type: String,
      required: true,
    },
  },
  { _id: false },
);

const userSchema = new mongoose.Schema<IUser>({
  name: {
    type: String,
    minlength: 2,
    maxlength: 30,
    default: "Ё-мое",
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    validate: {
      validator: (value: string) => validator.isEmail(value),
      message: "Некорректный формат email",
    },
  },
  password: {
    type: String,
    required: true,
    select: false,
  },
  tokens: {
    type: [tokenSchema],
    default: [],
    select: false,
  },
});

export default mongoose.model<IUser>("user", userSchema);
