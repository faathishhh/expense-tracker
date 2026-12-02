import { useState, useEffect } from "react";
import API from "../services/api";

import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";

const Home = () => {

    const [expenses, setExpenses] = useState([]);
    const [filterCategory, setFilterCategory] = useState("All");
    const [editingExpense, setEditingExpense] = useState(null);

    // Fetch Expenses
    const fetchExpenses = async () => {
        try {
            const { data } = await API.get("/expenses");
            setExpenses(data.expenses);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchExpenses();
    }, []);

    // Add Expense
    const handleAddExpense = async (expenseData) => {
        try {
            const { data } = await API.post("/expenses", expenseData);

            setExpenses((prev) => [
                data.expense,
                ...prev
            ]);

        } catch (error) {
            alert(error.response?.data?.message || "Failed to add expense");
        }
    };

    // Delete Expense
    const handleDeleteExpense = async (id) => {
        try {
            await API.delete(`/expenses/${id}`);

            setExpenses((prev) =>
                prev.filter((expense) => expense._id !== id)
            );

        } catch (error) {
            alert(error.response?.data?.message || "Failed to delete expense");
        }
    };

    // Select Expense for Editing
    const handleEditExpense = (expense) => {
        setEditingExpense(expense);
    };

    // Update Expense
    const handleUpdateExpense = async (id, expenseData) => {
        try {
            const { data } = await API.put(
                `/expenses/${id}`,
                expenseData
            );

            setExpenses((prev) =>
                prev.map((expense) =>
                    expense._id === id ? data.expense : expense
                )
            );

            setEditingExpense(null);

        } catch (error) {
            alert(error.response?.data?.message || "Failed to update expense");
        }
    };

    // Cancel Editing
    const handleCancelEdit = () => {
        setEditingExpense(null);
    };

    // Calculate Total Expense
    const totalExpense = expenses.reduce(
        (total, expense) => total + Number(expense.amount),
        0
    );

    // Filter Expenses
    const filteredExpenses =
        filterCategory === "All"
            ? expenses
            : expenses.filter(
                (expense) => expense.category === filterCategory
            );

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <h1 className="text-3xl font-bold text-purple-700 mb-2">
                    Expense Tracker
                </h1>

                <p className="text-gray-500 mb-8">
                    Manage your daily expenses easily.
                </p>

                {/* Total Expense Card */}
                <div className="bg-purple-600 text-white p-6 rounded-xl mb-8">

                    <p className="text-sm">
                        Total Expenses
                    </p>

                    <h2 className="text-3xl font-bold mt-2">
                        ₹{totalExpense.toFixed(2)}
                    </h2>

                    <p className="text-sm mt-2">
                        {expenses.length} expenses recorded
                    </p>

                </div>

                {/* Form and Expense List */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Expense Form */}
                    <ExpenseForm
                        onAddExpense={handleAddExpense}
                        editingExpense={editingExpense}
                        onUpdateExpense={handleUpdateExpense}
                        onCancelEdit={handleCancelEdit}
                    />

                    {/* Expense List Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <ExpenseForm
                            onAddExpense={handleAddExpense}
                            editingExpense={editingExpense}
                            onUpdateExpense={handleUpdateExpense}
                            onCancelEdit={handleCancelEdit}
                        />

                        {/* Filter and Expense List */}
                        <div>

                            <div className="bg-white p-4 rounded-xl shadow-sm mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Filter by Category
                                </label>

                                <select
                                    value={filterCategory}
                                    onChange={(e) => setFilterCategory(e.target.value)}
                                    className="w-full border border-gray-300 rounded-lg px-4 py-2"
                                >
                                    <option value="All">All Categories</option>
                                    <option value="Food">Food</option>
                                    <option value="Travel">Travel</option>
                                    <option value="Shopping">Shopping</option>
                                    <option value="Others">Others</option>
                                </select>
                            </div>

                            <ExpenseList
                                expenses={filteredExpenses}
                                onDeleteExpense={handleDeleteExpense}
                                onEditExpense={handleEditExpense}
                            />

                        </div>

                    </div>

                </div>

            </div>
        </div>
    );
};

export default Home;