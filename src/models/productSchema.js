import { mongoose } from "mongoose";
import Joi from "joi";

/*
const productSchema = new mongoose.Schema({
    id: { type: String, required: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number},
    description: { type: String }
});
*/

const productSchema = new mongoose.Schema({
    id: String,
    name: String,
    category: String,
    price: { type :Number, min: 0 },
    description: String,
});

const productValidationSchema = Joi.object({
    id: Joi.string().required(),
    name: Joi.string().required(),
    category: Joi.string().required(),
    price: Joi.number().required(),
    description: Joi.string().required(),
});


const Product = mongoose.model('Product', productSchema);

export { Product, productValidationSchema }
