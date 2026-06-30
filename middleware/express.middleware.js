import { body } from "express-validator";

export const UserValidation = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Please enter name."),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Please enter email.")
    .isEmail()
    .withMessage("Invalid email."),

  body("password")
    .trim()
    .notEmpty()
    .withMessage("Please enter password.")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters.")
    .isStrongPassword()
    .withMessage(
      "Password must contain uppercase, lowercase, number, and special character."
    ),
];

export const BookValidation = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Book title is required."),

  body("author")
    .trim()
    .notEmpty()
    .withMessage("Author name is required."),

  body("description")
    .trim()
    .notEmpty()
    .withMessage("Description is required."),

  body("category")
    .trim()
    .notEmpty()
    .withMessage("Category is required."),

  body("price")
    .notEmpty()
    .withMessage("Price is required.")
    .isFloat({ gt: 0 })
    .withMessage("Price must be greater than 0."),
];