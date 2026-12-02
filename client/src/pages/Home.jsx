import { useState, useEffect } from "react";
import {
    Wallet,
    IndianRupee,
    Receipt,
    ChevronDown,
    TrendingUp,
} from "lucide-react";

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
            setExpenses((prev) => [data.expense, ...prev]);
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
        <div className="min-h-screen bg-gray-50 p-4 md:p-8">

            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="flex items-center gap-3 mb-8">

                    <div className="bg-purple-100 p-3 rounded-xl">
                        <Wallet className="text-purple-700" size={28} />
                    </div>

                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Expense Tracker
                        </h1>

                        <p className="text-gray-500 text-sm mt-1">
                            Manage your daily expenses easily.
                        </p>
                    </div>

                </div>

                {/* Total Expense Card */}
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6 rounded-2xl mb-8 shadow-lg">

                    <div className="flex items-center justify-between">

                        <div>
                            <p className="text-purple-100 text-sm font-medium">
                                Total Expenses
                            </p>

                            <div className="flex items-center gap-2 mt-2">

                                <IndianRupee size={28} />

                                <h2 className="text-3xl font-bold">
                                    {totalExpense.toFixed(2)}
                                </h2>

                            </div>

                            <p className="text-purple-100 text-sm mt-3">
                                {expenses.length} expenses recorded
                            </p>
                        </div>

                        <div className="bg-white/20 p-4 rounded-xl">
                            <TrendingUp size={32} />
                        </div>

                    </div>

                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Expense Form */}
                    <ExpenseForm
                        onAddExpense={handleAddExpense}
                        editingExpense={editingExpense}
                        onUpdateExpense={handleUpdateExpense}
                        onCancelEdit={handleCancelEdit}
                    />

                    {/* Filter and Expense List */}
                    <div>

                        {/* Category Filter */}
                        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 mb-4">

                            <div className="flex items-center gap-2 mb-3">

                                <Receipt size={18} className="text-purple-600" />

                                <label className="text-sm font-semibold text-gray-700">
                                    Filter Expenses
                                </label>

                            </div>

                            <div className="relative">

                                <select
                                    value={filterCategory}
                                    onChange={(e) => setFilterCategory(e.target.value)}
                                    className="w-full appearance-none border border-gray-200 rounded-lg px-4 py-3 pr-10 bg-gray-50 text-gray-700 outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 cursor-pointer"
                                >
                                    <option value="All">All Categories</option>
                                    <option value="Food">Food</option>
                                    <option value="Travel">Travel</option>
                                    <option value="Shopping">Shopping</option>
                                    <option value="Others">Others</option>
                                </select>

                                <ChevronDown
                                    size={18}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                                />

                            </div>

                            <p className="text-xs text-gray-400 mt-2">
                                Showing {filteredExpenses.length} of {expenses.length} expenses
                            </p>

                        </div>

                        {/* Expense List */}
                        <ExpenseList
                            expenses={filteredExpenses}
                            onDeleteExpense={handleDeleteExpense}
                            onEditExpense={handleEditExpense}
                        />

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Home;