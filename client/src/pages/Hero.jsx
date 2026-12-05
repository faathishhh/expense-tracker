import { useState, useEffect } from "react";

import {
    Wallet,
    IndianRupee,
    Receipt,
    ChevronDown,
    TrendingUp,
    Moon,
    Sun,
    Sparkles,
    ArrowUpRight,
    CreditCard,
} from "lucide-react";

import API from "../services/api";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";

const Hero = () => {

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

        <div className={`min-h-screen transition-colors duration-300 ${darkMode
                ? "bg-[#0b0b16] text-white"
                : "bg-[#f7f7fc] text-gray-900"
            }`}>

            <div className="max-w-7xl mx-auto px-4 py-8 md:px-8 lg:py-10">

                {/* HEADER */}

                <header className="flex items-center justify-between mb-10">

                    <div className="flex items-center gap-4">

                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
                            <Wallet size={28} className="text-white" />
                        </div>

                        <div>
                            <h1 className={`text-2xl md:text-3xl font-bold tracking-tight ${darkMode ? "text-white" : "text-gray-900"
                                }`}>
                                Expense Tracker
                            </h1>

                            <p className={`text-sm mt-1 ${darkMode ? "text-gray-400" : "text-gray-500"
                                }`}>
                                Manage your money, smarter every day.
                            </p>
                        </div>

                    </div>

                    <button
                        onClick={() => setDarkMode((prev) => !prev)}
                        className={`w-12 h-12 flex items-center justify-center rounded-2xl transition-all duration-300 hover:scale-105 ${darkMode
                                ? "bg-gray-800 text-yellow-400 hover:bg-gray-700"
                                : "bg-white text-purple-600 shadow-sm hover:shadow-md"
                            }`}
                        title={darkMode ? "Light Mode" : "Dark Mode"}
                        aria-label={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                    >
                        {darkMode ? <Sun size={22} /> : <Moon size={22} />}
                    </button>

                </header>


                {/* SUMMARY CARD */}

                <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 p-7 md:p-10 mb-8 shadow-xl shadow-purple-500/20">

                    {/* Decorative circles */}

                    <div className="absolute -top-20 -right-10 w-72 h-72 bg-white/10 rounded-full blur-2xl"></div>

                    <div className="absolute -bottom-28 right-1/3 w-64 h-64 bg-indigo-300/20 rounded-full blur-3xl"></div>

                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">

                        <div>

                            <div className="flex items-center gap-2 mb-4">

                                <div className="bg-white/20 p-2 rounded-xl">
                                    <CreditCard size={18} className="text-white" />
                                </div>

                                <p className="text-purple-100 text-sm font-medium">
                                    Total Expenses
                                </p>

                            </div>

                            <div className="flex items-center gap-2">

                                <IndianRupee size={32} className="text-white" />

                                <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                                    {totalExpense.toFixed(2)}
                                </h2>

                            </div>

                            <p className="text-purple-100 text-sm mt-4">
                                Keep track of where your money goes.
                            </p>

                        </div>


                        <div className="flex items-center gap-4">

                            <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl p-5">

                                <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-white/20 mb-3">
                                    <TrendingUp size={30} className="text-white" />
                                </div>

                                <p className="text-purple-100 text-xs">
                                    Recorded Transactions
                                </p>

                                <h3 className="text-3xl font-bold mt-1">
                                    {expenses.length}
                                </h3>

                            </div>

                        </div>

                    </div>

                    <div className="absolute top-6 right-8 opacity-20 hidden md:block">
                        <Sparkles size={45} />
                    </div>

                </section>


                {/* MAIN CONTENT */}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">


                    {/* LEFT - ADD EXPENSE */}

                    <div>

                        <ExpenseForm
                            onAddExpense={handleAddExpense}
                            editingExpense={editingExpense}
                            onUpdateExpense={handleUpdateExpense}
                            onCancelEdit={handleCancelEdit}
                            darkMode={darkMode}
                        />

                    </div>


                    {/* RIGHT - FILTER + EXPENSE LIST */}

                    <div className="space-y-6">


                        {/* FILTER CARD */}

                        <div className={`rounded-2xl p-6 border transition-all duration-300 ${darkMode
                                ? "bg-[#151524] border-gray-800"
                                : "bg-white border-gray-100 shadow-sm"
                            }`}>

                            <div className="flex items-center justify-between mb-5">

                                <div className="flex items-center gap-3">

                                    <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                                        <Receipt size={20} className="text-purple-600" />
                                    </div>

                                    <div>

                                        <h3 className={`font-semibold ${darkMode ? "text-white" : "text-gray-800"
                                            }`}>
                                            Filter Expenses
                                        </h3>

                                        <p className="text-xs text-gray-400 mt-1">
                                            Find transactions by category
                                        </p>

                                    </div>

                                </div>

                                <ArrowUpRight size={20} className="text-purple-500" />

                            </div>


                            <div className="relative">

                                <select
                                    value={filterCategory}
                                    onChange={(e) => setFilterCategory(e.target.value)}
                                    className={`w-full appearance-none rounded-xl border px-4 py-3.5 pr-10 outline-none focus:ring-2 focus:ring-purple-500 transition-all cursor-pointer ${darkMode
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
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                                />

                            </div>


                            <div className="flex justify-between items-center mt-4">

                                <p className="text-xs text-gray-400">
                                    Showing {filteredExpenses.length} of {expenses.length} expenses
                                </p>

                                <span className="text-xs font-semibold text-purple-500">
                                    {filterCategory === "All" ? "All Records" : filterCategory}
                                </span>

                            </div>

                        </div>


                        {/* EXPENSE LIST */}

                        <ExpenseList
                            expenses={filteredExpenses}
                            onDeleteExpense={handleDeleteExpense}
                            onEditExpense={handleEditExpense}
                            darkMode={darkMode}
                        />

                    </div>

                </div>


                {/* FOOTER */}

                <footer className={`text-center mt-12 py-6 border-t ${darkMode ? "border-gray-800" : "border-gray-200"
                    }`}>

                    <p className="text-sm text-gray-400">
                        Made with ❤️ | Expense Tracker
                    </p>

                </footer>

            </div>

        </div>

    );
};

export default Hero;