import mongoose from "mongoose";
const { Schema, model } = mongoose;

const UserSchema = new Schema({
    email:{type:String, required:true, unique:true},
    first_name: { type: String},
    last_name: { type: String},
    mobile: { type: String},
    gender: { type: String},
    
    username: { type: String, required: true },
    cartItems: [
    {
      id: String,
      name: String,
      price: Number,
    },
  ],
    orderItems: [
    {
      id: String,
      name: String,
      price: Number,
    },
  ],
    });

const ItemsSchema = new Schema({
  naturalItems: [
    {
      id: String,
      name: String,
      price: Number,
    },
  ],
  accesoriesItems: [
    {
      id: String,
      name: String,
      price: Number,
    },
  ],
    
    artificialItems: [
    {
      id: String,
      name: String,
      price: Number,
    },
  ],
});
 
// export default mongoose.models.User || model("User", UserSchema);
export const User = mongoose.models.User || model("User", UserSchema);
export const Items = mongoose.models.Items || model("Items", ItemsSchema);