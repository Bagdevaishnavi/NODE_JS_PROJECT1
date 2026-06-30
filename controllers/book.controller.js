import { validationResult } from "express-validator";
import Book from "../models/book.model.js";

// Get All Books
export const getAllBook = async (req, res) => {
  try {
    const search = req.query.search || "";
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    const filter = {
      title: {
        $regex: search,
        $options: "i",
      },
    };

    const total = await Book.countDocuments(filter);
    const totalPage = Math.ceil(total / limit);

    const data = await Book.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ title: 1 });

    return res.status(200).json({
      success: true,
      message: "All books fetched successfully.",
      page,
      totalPage,
      total,
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Book
export const getBook = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await Book.findById(id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Book not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Book found successfully.",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create Book
export const createBook = async (req, res) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const data = await Book.create(req.body);

    return res.status(201).json({
      success: true,
      message: "Book created successfully.",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Book
export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await Book.findByIdAndDelete(id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Book not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Book deleted successfully.",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Book
export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await Book.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Book not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Book updated successfully.",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};