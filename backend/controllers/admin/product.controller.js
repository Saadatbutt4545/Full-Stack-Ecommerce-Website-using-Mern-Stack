import Product from "../../models/Product.model.js";

export const CreateProduct = async (req, res, next) => {
  const { title, description, image, price, category } = req.body;
  try {
    const product = new Product({
      title,
      description,
      image,
      price,
      category,
    });
    await product.save();
    res.status(201).json({
      success: true,
      message: "Product created successfully",
    });
  } catch (error) {
    next(error);
  }
};

export const FetchAllProducts = async (req, res, next) => {
  try {
    const products = await Product.find();
    res.status(200).json({
      success: true,
      products,
    });
  } catch (error) {
    next(error);
  }
};

export const FetchSingleProduct = async (req, res, next) => {
  const { id } = req.params;
  try {
    const product = await Product.findById(id);
    res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    next(error);
  }
};

export const UpdateProduct = async (req, res, next) => {
  const { id } = req.params;
  const { title, description, image, price, category } = req.body;
  try {
    const product = await Product.findByIdAndUpdate(id, {
      title,
      description,
      image,
      price,
      category,
    });
    res.status(200).json({
      success: true,
      message: "Product updated successfully",
    });
  } catch (error) {
    next(error);
  }
};

export const DeleteProduct = async (req, res, next) => {
  const { id } = req.params;
  try {
    await Product.findByIdAndDelete(id);
    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
