import express from 'express';
import mongoose from "mongoose";
import { Product, productValidationSchema } from "../models/productSchema.js";

let router = express.Router();
mongoose.connect('mongodb://localhost:27017/broadway');


// (C) add product : http://localhost/product/
router.post('/', async (req, res) => {
    const { error } = productValidationSchema.validate(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const product = new Product(req.body);
        await product.save();
        res.status(201).send(product);
    } catch(error) {
        res.status(400).send(error);
    }
});

// (R) get all products : http://localhost/product/#id
router.get('/', async (req, res) => {
    try {
        const product = await Product.find();
        if (!product) {
            return res.status(404).send();
        }
        res.send(product);
    } catch (error) {
        res.status(500).send(error);
    }
});


// (U) update product : http://localhost/product/#id
router.put('/:id', async (req, res) => {    
    const { error } = productValidationSchema.validate(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const product = await Product.findOneAndUpdate({id: req.params.id}, 
            req.body, 
            { new: true, upsert: false}
        );
        if (!product) {
            return res.statu(400).send();
        }
        res.send(product);
    } catch (error) {
        res.status(400).send(error);    }
});

// (D) delete product : http://localhost/product/#id
router.delete('/:id', async (req, res) => {
    try {
        const product = await Product.deleteOne({id: req.params.id});
        if (!product) {
            return res.status(404).send();
        }
        res.send(product);
    } catch (error) {
        res.status(500).send(error);
    }
});

// (R) get product by product price: http://localhost/product/lowest_price/highest_price
router.get('/:keywords/:lowest/:highest', async (req, res) => {
    console.log('Hit : ' + '/:keywords/:lowest/:highest');
    try {
        const keywords = req.params.keywords;
        const lowest = Number(req.params.lowest);
        const highest = Number(req.params.highest);

        if (isNaN(lowest) || isNaN(highest)) {
            return res.status(400).json({ error: "lowest and highest must be numbers"});
        }

        const results = await Product.find({
            $or: [
                {name : { $regex: keywords, $options: 'i'}},
                {category : { $regex: keywords, $options: 'i'}},
                {description : { $regex: keywords, $options: 'i'}}
            ],
            price: {
                $gte: lowest,
                $lte: highest
            }
        });
        if (!results) {
            return res.status(400).send();
        }
        console.log(results);
        res.send(results);
    } catch (err) {
        console.log("Error catched: Get product fail.");
        console.log(err);
    }     
});


// (R) get product by keyword: http://localhost/product/keywords
router.get('/:keywords', async (req, res) => {
    console.log('Hit : ' + '/:keywords');    
    try {
        let keywords = req.params.keywords;
        const results = await Product.find({
            $or: [
                {name : { $regex: keywords, $options: 'i'}},
                {category : { $regex: keywords, $options: 'i'}},
                {description : { $regex: keywords, $options: 'i'}}
            ]
        });
        if (!results) {
            return res.status(400).send();
        }
        console.log(results);
        res.send(results);
    } catch (err) {
        console.log("Error catched: Get product fail.");
        console.log(err);
    }
});

export { router };
