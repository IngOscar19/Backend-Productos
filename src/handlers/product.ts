import Product from "../models/Product.model";
import { Request, Response } from "express";

export const createProduct = async (req: Request, res: Response) => {
    try {
        const product = await Product.create(req.body)
        res.json({ data: product })
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Error al crear el producto' });
    }
}

export const getProducts = async (req: Request, res: Response) => {
    try {
        const products = await Product.findAll({
            order: [['price', 'DESC']],
            limit: 8,
            attributes: { exclude: ['quantity', 'createdAt', 'updatedAt'] }
        });
        res.json({ data: products });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Error al obtener los productos' });
    }
}

export const getProductsbyId = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await Product.findOne({
            where: { id, availability: true },
            attributes: { exclude: ['quantity', 'createdAt', 'updatedAt'] }
        });

        if (!product) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }
        res.json({ data: product });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Error al obtener el producto' });
    }
}

export const updateProductById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }
        await product.update(req.body);
        res.json({ data: product });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Error al actualizar el producto' });
    }
}

export const updateAvailability = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }
        product.availability = !product.dataValues.availability;
        await product.save();
        res.json({ data: product });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Error al actualizar el producto' });
    }
}

export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }
        await product.destroy();
        res.json({ data: 'Producto Eliminado' });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Error al eliminar el producto' }); 
    }
}