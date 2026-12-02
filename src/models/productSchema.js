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

productSchema.methods.toString = function() {
    return `產品編號: ${this.id}\n產品名稱: ${this.name}\n產品售價: ${this.price}\n產品描述: ${this.description}\n`;
};

const Product = mongoose.model('Product', productSchema);

export default Product;
