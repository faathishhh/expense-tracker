import { useState, useEffect } from "react";
import {
    Wallet,
    IndianRupee,
    Receipt,
    ChevronDown,
    TrendingUp,
    Moon,
    Sun,
} from "lucide-react";

import API from "../services/api";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";

const Home = () => {

    const [expenses, setExpenses] = useState([]);
    const [filterCategory, setFilterCategory] = useState("All");
    const [editingExpense, setEditingExpense] = useState(null);

    const [darkMode, setDarkMode] = useState(
        () => localStorage.getItem("theme") === "dark"
    );

    useEffect(() => {
        localStorage.setItem("theme", darkMode ? "dark" : "light");
    }, [darkMode]);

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

    const handleAddExpense = async (expenseData) => {
        try {
            const { data } = await API.post("/expenses", expenseData);
            setExpenses((prev) => [data.expense, ...prev]);
        } catch (error) {
            alert(error.response?.data?.message || "Failed to add expense");
        }
    };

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

    const handleEditExpense = (expense) => {
        setEditingExpense(expense);
    };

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

    const handleCancelEdit = () => {
        setEditingExpense(null);
    };

    const totalExpense = expenses.reduce(
        (total, expense) => total + Number(expense.amount),
        0
    );

    const filteredExpenses =
        filterCategory === "All"
            ? expenses
            : expenses.filter(
                (expense) => expense.category === filterCategory
            );

    return (
        <div
            className={`min-h-screen p-4 md:p-8 transition-colors duration-300 ${darkMode
                    ? "bg-gray-950 text-white"
                    : "bg-gray-50 text-gray-900"
                }`}
        >

            <div className="max-w-6xl mx-auto">

                <div className="flex items-center gap-3 mb-8">

                    <div className="bg-purple-100 p-3 rounded-xl">
                        <Wallet className="text-purple-700" size={28} />
                    </div>

                    <div>
                        <h1 className={`text-3xl font-bold ${darkMode ? "text-white" : "text-gray-800"
                            }`}>
                            Expense Tracker
                        </h1>

                        <p className={`text-sm mt-1 ${darkMode ? "text-gray-400" : "text-gray-500"
                            }`}>
                            Manage your daily expenses easily.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setDarkMode((prev) => !prev)}
                        className={`ml-auto p-3 rounded-xl transition-all duration-300 ${darkMode
                                ? "bg-gray-800 text-yellow-400 hover:bg-gray-700"
                                : "bg-purple-100 text-purple-700 hover:bg-purple-200"
                            }`}
                        title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                        aria-label={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                    >
                        {darkMode ? (
                            <Sun size={22} />
                        ) : (
                            <Moon size={22} />
                        )}
                    </button>

                </div>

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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Expense Form */}
                    <ExpenseForm
                        onAddExpense={handleAddExpense}
                        editingExpense={editingExpense}
                        onUpdateExpense={handleUpdateExpense}
                        onCancelEdit={handleCancelEdit}
                        darkMode={darkMode}
                    />

                    <div>

                        <div className={`p-5 rounded-xl shadow-sm border mb-4 transition-colors duration-300 ${darkMode
                                ? "bg-gray-900 border-gray-800"
                                : "bg-white border-gray-100"
                            }`}>

                            <div className="flex items-center gap-2 mb-3">

                                <Receipt size={18} className="text-purple-500" />

                                <label className={`text-sm font-semibold ${darkMode ? "text-gray-200" : "text-gray-700"
                                    }`}>
                                    Filter Expenses
                                </label>

                            </div>

                            <div className="relative">

                                <select
                                    value={filterCategory}
                                    onChange={(e) => setFilterCategory(e.target.value)}
                                    className={`w-full appearance-none border rounded-lg px-4 py-3 pr-10 outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer transition-colors ${darkMode
                                            ? "bg-gray-800 border-gray-700 text-white"
                                            : "bg-gray-50 border-gray-200 text-gray-700"
                                        }`}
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

                            <p className={`text-xs mt-2 ${darkMode ? "text-gray-400" : "text-gray-400"
                                }`}>
                                Showing {filteredExpenses.length} of {expenses.length} expenses
                            </p>

                        </div>

                        <ExpenseList
                            expenses={filteredExpenses}
                            onDeleteExpense={handleDeleteExpense}
                            onEditExpense={handleEditExpense}
                            darkMode={darkMode}
                        />

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Home;