import { mongoose } from "mongoose";
import Joi from "joi";

const productSchema = new mongoose.Schema({
    id: String,
    name: String,
    category: String,
    price: { type :Number, min: 0 },
    description: String,
});

const joiSchema = Joi.object({
    id: Joi.string().required(),
    name: Joi.string().required(),
    category: Joi.string().required(),
    price: Joi.number().required(),
    description: Joi.string().required(),
});

productSchema.statics.joiSchema = joiSchema;

const Product = mongoose.model('Product', productSchema);

export default Product;
