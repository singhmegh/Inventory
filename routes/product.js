const express = require("express");
const Product = require("../models/product");
const authMiddleware = require("../middleware/auth");


const router = express.Router();


// Product API (Protected)
router.post("/products", authMiddleware, async (req, res) => {
  try {
    const { name, description, price, stock } = req.body;
    if (!name || !price || !stock) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const product = new Product({
      name,
      description,
      price,
      stock,
    });

    await product.save();

    res.status(201).json({
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET ALL PRODUCTS
router.get("/products", authMiddleware, async (req, res) => {
  try {
    const products = await Product.find();

    res.status(200).json({
      message: "Products fetched successfully",
      products,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET PRODUCT BY ID (Protected)
router.get("/products/:id", authMiddleware, async (req, res) => {
  try {
    const productId = req.params.id;

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      message: "Product fetched successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({ message: "Invalid product ID" });
  }
});

// UPDATE PRODUCT BY ID 
router.put("/products/:id", authMiddleware, async (req, res) => {
  try {
    const productId = req.params.id;
    const { name, description, price, stock } = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      {
        name,
        description,
        price,
        stock,
      },
      { new: true } 
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    res.status(500).json({ message: "Invalid product ID" });
  }
});


module.exports = router;

/**
 * @swagger
 * /products:
 *   post:
 *     summary: Add Product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *               - stock
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               stock:
 *                 type: number
 *     responses:
 *       201:
 *         description: Product added
 */

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Get all products
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Products fetched
 */

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Get product by ID
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Product fetched
 */


/**
 * @swagger
 * /products/{id}:
 *   put:
 *     summary: Update product by ID
 *     description: Update product details or stock quantity using product ID
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: MongoDB product ID
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               stock:
 *                 type: number
 *     responses:
 *       200:
 *         description: Product updated successfully
 *       400:
 *         description: Invalid product ID or bad request
 *       401:
 *         description: Unauthorized (JWT missing or invalid)
 *       404:
 *         description: Product not found
 *       500:
 *         description: Server error
 */
