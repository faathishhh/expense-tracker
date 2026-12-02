

import Expense from "../models/expenseModel.js";



export const addExpense = async (req, res) => {
    try {
        const { title, amount, category } = req.body;

        if (!title || !amount || !category) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
            return res.status(400).json({
                message: "Amount must be greater than zero"
            });
        }

        const expense = await Expense.create({
            title,
            amount,
            category
        });

        res.status(201).json({
            message: "Expense added successfully",
            expense
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};





export const getExpenses = async (req, res) => {
    try {

        const expenses = await Expense.find().sort({ createdAt: -1 });

        res.status(200).json({
            message: "Expenses fetched successfully", expenses

        });


    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
}


// Delete Expense
export const deleteExpense = async (req, res) => {
    try {
        const { id } = req.params;

        const expense = await Expense.findByIdAndDelete(id);

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};





// Update Expense
export const updateExpense = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, amount, category } = req.body;

        if (!title || !amount || !category) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
            return res.status(400).json({
                message: "Amount must be greater than zero"
            });
        }

        const expense = await Expense.findByIdAndUpdate(
            id,
            { title, amount, category },
            { new: true, runValidators: true }
        );

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense updated successfully",
            expense
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};