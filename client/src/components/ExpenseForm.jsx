import { useState, useEffect } from "react";

const ExpenseForm = ({
    onAddExpense,
    editingExpense,
    onUpdateExpense,
    onCancelEdit,
    darkMode
}) => {

    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");

    useEffect(() => {
        if (editingExpense) {
            setTitle(editingExpense.title);
            setAmount(editingExpense.amount);
            setCategory(editingExpense.category);
        } else {
            setTitle("");
            setAmount("");
            setCategory("");
        }
    }, [editingExpense]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim() || !amount || !category) {
            return alert("All fields are required");
        }

        if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
            return alert("Amount must be greater than zero");
        }

        const expenseData = {
            title: title.trim(),
            amount: Number(amount),
            category
        };

        if (editingExpense) {
            onUpdateExpense(editingExpense._id, expenseData);
        } else {
            onAddExpense(expenseData);
        }
    };

    const inputStyle = `w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-purple-500 transition-colors ${darkMode
            ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400"
            : "bg-white border-gray-300 text-gray-800"
        }`;

    const labelStyle = `block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"
        }`;

    return (
        <div
            className={`p-6 rounded-xl shadow-sm border transition-colors duration-300 ${darkMode
                    ? "bg-gray-900 border-gray-800 text-white"
                    : "bg-white border-gray-100 text-gray-800"
                }`}
        >

            <h2 className="text-xl font-semibold mb-5">
                {editingExpense ? "Edit Expense" : "Add New Expense"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

                <div>
                    <label className={labelStyle}>
                        Expense Title
                    </label>

                    <input
                        type="text"
                        placeholder="Enter expense title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className={inputStyle}
                    />
                </div>

                <div>
                    <label className={labelStyle}>
                        Amount
                    </label>

                    <input
                        type="number"
                        placeholder="Enter amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className={inputStyle}
                    />
                </div>

                <div>
                    <label className={labelStyle}>
                        Category
                    </label>

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className={`${inputStyle} cursor-pointer`}
                    >
                        <option value="">Select Category</option>
                        <option value="Food">Food</option>
                        <option value="Travel">Travel</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Others">Others</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="w-full bg-purple-600 text-white py-2.5 rounded-lg hover:bg-purple-700 transition-colors duration-200 font-medium"
                >
                    {editingExpense ? "Update Expense" : "Add Expense"}
                </button>

                {editingExpense && (
                    <button
                        type="button"
                        onClick={onCancelEdit}
                        className={`w-full py-2.5 rounded-lg transition-colors ${darkMode
                                ? "bg-gray-700 text-gray-200 hover:bg-gray-600"
                                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                            }`}
                    >
                        Cancel
                    </button>
                )}

            </form>
        </div>
    );
};

export default ExpenseForm;