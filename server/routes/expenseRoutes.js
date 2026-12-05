import express from "express";
import { addExpense, deleteExpense, getExpenses, updateExpense } from "../controllers/expenseControllers.js";

const router = express.Router();

router.post("/expenses", addExpense);
router.get("/expenses", getExpenses);
router.delete("/expenses/:id", deleteExpense);
router.put("/expenses/:id", updateExpense);

export default router;