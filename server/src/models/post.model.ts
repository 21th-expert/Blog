import { Schema, model, Document, Types } from "mongoose";

export interface IPost extends Document {
  title: string;
  description: string;
  author: string;
  likes: Types.ObjectId[];
  dislikes: Types.ObjectId[];
}

const postSchema = new Schema<IPost>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    author: { type: String, required: true },

    likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
    dislikes: [{ type: Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
);

export default model<IPost>("Post", postSchema);
