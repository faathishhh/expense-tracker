import { useState, useEffect } from "react";

import {
    PlusCircle,
    Pencil,
    IndianRupee,
    Tag,
    FileText,
} from "lucide-react";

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


    const inputStyle = `w-full rounded-xl border px-4 py-3.5 outline-none transition-all duration-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 ${darkMode
            ? "bg-gray-800 border-gray-700 text-white placeholder-gray-500"
            : "bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400 focus:bg-white"
        }`;

    const labelStyle = `block text-sm font-semibold mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"
        }`;

    const iconStyle = "absolute left-4 top-1/2 -translate-y-1/2 text-purple-500";


    return (

        <div className={`rounded-2xl p-6 md:p-8 border shadow-sm transition-all duration-300 ${darkMode
                ? "bg-[#151524] border-gray-800"
                : "bg-white border-gray-100"
            }`}>

            {/* FORM HEADER */}

            <div className="flex items-center gap-3 mb-8">

                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/20">

                    {editingExpense ? (
                        <Pencil size={22} className="text-white" />
                    ) : (
                        <PlusCircle size={24} className="text-white" />
                    )}

                </div>

                <div>

                    <h2 className={`text-xl font-bold ${darkMode ? "text-white" : "text-gray-900"
                        }`}>
                        {editingExpense ? "Edit Expense" : "Add New Expense"}
                    </h2>

                    <p className="text-sm text-gray-400 mt-1">
                        {editingExpense
                            ? "Update your transaction details"
                            : "Record your latest spending"}
                    </p>

                </div>

            </div>


            <form onSubmit={handleSubmit} className="space-y-6">


                {/* TITLE */}

                <div>

                    <label className={labelStyle}>
                        Expense Title
                    </label>

                    <div className="relative">

                        <FileText size={18} className={iconStyle} />

                        <input
                            type="text"
                            placeholder="e.g. Grocery shopping"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className={`${inputStyle} pl-11`}
                        />

                    </div>

                </div>


                {/* AMOUNT */}

                <div>

                    <label className={labelStyle}>
                        Amount
                    </label>

                    <div className="relative">

                        <IndianRupee size={18} className={iconStyle} />

                        <input
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder="Enter amount"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className={`${inputStyle} pl-11`}
                        />

                    </div>

                </div>


                {/* CATEGORY */}

                <div>

                    <label className={labelStyle}>
                        Category
                    </label>

                    <div className="relative">

                        <Tag size={18} className={iconStyle} />

                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className={`${inputStyle} pl-11 cursor-pointer`}
                        >

                            <option value="">Select Category</option>
                            <option value="Food">Food</option>
                            <option value="Travel">Travel</option>
                            <option value="Shopping">Shopping</option>
                            <option value="Others">Others</option>

                        </select>

                    </div>

                </div>


                {/* SUBMIT BUTTON */}

                <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3.5 rounded-xl font-semibold shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                >

                    {editingExpense ? (
                        <>
                            <Pencil size={18} />
                            Update Expense
                        </>
                    ) : (
                        <>
                            <PlusCircle size={19} />
                            Add Expense
                        </>
                    )}

                </button>


                {/* CANCEL BUTTON */}

                {editingExpense && (

                    <button
                        type="button"
                        onClick={onCancelEdit}
                        className={`w-full py-3 rounded-xl font-medium transition-all ${darkMode
                                ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                            }`}
                    >
                        Cancel Editing
                    </button>

                )}

            </form>


            {/* BOTTOM INFO */}

            {!editingExpense && (

                <div className={`mt-8 p-4 rounded-xl flex items-center gap-3 ${darkMode
                        ? "bg-purple-500/10"
                        : "bg-purple-50"
                    }`}>

                    <div className="w-9 h-9 rounded-lg bg-purple-100 flex items-center justify-center">

                        <IndianRupee size={18} className="text-purple-600" />

                    </div>

                    <p className={`text-xs leading-relaxed ${darkMode ? "text-gray-400" : "text-gray-500"
                        }`}>
                        Keep your expenses organized and stay in control of your spending.
                    </p>

                </div>

            )}

        </div>

    );

};

export default ExpenseForm;