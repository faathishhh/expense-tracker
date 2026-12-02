import { useState, useEffect } from "react";

const ExpenseForm = ({
    onAddExpense,
    editingExpense,
    onUpdateExpense,
    onCancelEdit
}) => {

    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");

    // Populate Form When Editing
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

    // Handle Form Submission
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

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm">

            <h2 className="text-xl font-semibold mb-5">
                {editingExpense ? "Edit Expense" : "Add New Expense"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

                {/* Title */}
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Expense Title
                    </label>

                    <input
                        type="text"
                        placeholder="Enter expense title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-purple-500"
                    />
                </div>

                {/* Amount */}
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Amount
                    </label>

                    <input
                        type="number"
                        placeholder="Enter amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-purple-500"
                    />
                </div>

                {/* Category */}
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Category
                    </label>

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-purple-500"
                    >
                        <option value="">Select Category</option>
                        <option value="Food">Food</option>
                        <option value="Travel">Travel</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Others">Others</option>
                    </select>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full bg-purple-600 text-white py-2.5 rounded-lg hover:bg-purple-700 transition"
                >
                    {editingExpense ? "Update Expense" : "Add Expense"}
                </button>

                {/* Cancel Button */}
                {editingExpense && (
                    <button
                        type="button"
                        onClick={onCancelEdit}
                        className="w-full bg-gray-200 text-gray-700 py-2.5 rounded-lg hover:bg-gray-300"
                    >
                        Cancel
                    </button>
                )}

            </form>
        </div>
    );
};

export default ExpenseForm;