import {
    Pencil,
    Trash2,
    Receipt,
} from "lucide-react";

const ExpenseList = ({
    expenses,
    onDeleteExpense,
    onEditExpense,
    darkMode
}) => {

    const getCategoryStyle = (category) => {
        const styles = {
            Food: darkMode
                ? "bg-orange-500/20 text-orange-400"
                : "bg-orange-100 text-orange-700",

            Travel: darkMode
                ? "bg-blue-500/20 text-blue-400"
                : "bg-blue-100 text-blue-700",

            Shopping: darkMode
                ? "bg-purple-500/20 text-purple-400"
                : "bg-purple-100 text-purple-700",

            Others: darkMode
                ? "bg-gray-700 text-gray-300"
                : "bg-gray-100 text-gray-700",
        };

        return styles[category] || (
            darkMode
                ? "bg-green-500/20 text-green-400"
                : "bg-green-100 text-green-700"
        );
    };

    return (
        <div className={`p-6 rounded-xl shadow-sm border transition-colors duration-300 ${darkMode
                ? "bg-gray-900 border-gray-800"
                : "bg-white border-gray-100"
            }`}>

            <div className="flex items-center justify-between mb-6">

                <div>
                    <h2 className={`text-xl font-semibold ${darkMode ? "text-white" : "text-gray-800"
                        }`}>
                        Recent Expenses
                    </h2>

                    <p className={`text-sm mt-1 ${darkMode ? "text-gray-400" : "text-gray-500"
                        }`}>
                        Track all your transactions
                    </p>
                </div>

                <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                    {expenses.length} Records
                </span>

            </div>

            <div className="overflow-x-auto">

                <table className="w-full text-left">

                    <thead>
                        <tr className={`border-b text-sm ${darkMode
                                ? "border-gray-700 text-gray-400"
                                : "border-gray-200 text-gray-500"
                            }`}>
                            <th className="py-3 px-2">Expense</th>
                            <th className="py-3 px-2">Category</th>
                            <th className="py-3 px-2">Amount</th>
                            <th className="py-3 px-2 text-center">Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {expenses.length === 0 ? (

                            <tr>
                                <td colSpan="4" className="text-center py-12">

                                    <Receipt
                                        size={40}
                                        className={`mx-auto mb-3 ${darkMode ? "text-gray-600" : "text-gray-300"
                                            }`}
                                    />

                                    <p className={`font-medium ${darkMode ? "text-gray-300" : "text-gray-600"
                                        }`}>
                                        No expenses found
                                    </p>

                                    <p className={`text-sm mt-1 ${darkMode ? "text-gray-500" : "text-gray-400"
                                        }`}>
                                        Your transactions will appear here.
                                    </p>

                                </td>
                            </tr>

                        ) : (

                            expenses.map((expense) => (

                                <tr
                                    key={expense._id}
                                    className={`border-b transition-colors ${darkMode
                                            ? "border-gray-800 hover:bg-gray-800/60"
                                            : "border-gray-100 hover:bg-gray-50"
                                        }`}
                                >

                                    {/* Expense Title */}
                                    <td className={`py-4 px-2 font-medium ${darkMode ? "text-gray-200" : "text-gray-800"
                                        }`}>
                                        {expense.title}
                                    </td>

                                    {/* Category */}
                                    <td className="py-4 px-2">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryStyle(expense.category)}`}>
                                            {expense.category}
                                        </span>
                                    </td>

                                    {/* Amount */}
                                    <td className={`py-4 px-2 font-semibold ${darkMode ? "text-gray-200" : "text-gray-800"
                                        }`}>
                                        ₹{Number(expense.amount).toFixed(2)}
                                    </td>

                                    {/* Actions */}
                                    <td className="py-4 px-2">

                                        <div className="flex justify-center gap-2">

                                            <button
                                                type="button"
                                                onClick={() => onEditExpense(expense)}
                                                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition ${darkMode
                                                        ? "bg-blue-500/20 text-blue-400 hover:bg-blue-500/30"
                                                        : "bg-blue-50 text-blue-600 hover:bg-blue-100"
                                                    }`}
                                            >
                                                <Pencil size={14} />
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => onDeleteExpense(expense._id)}
                                                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition ${darkMode
                                                        ? "bg-red-500/20 text-red-400 hover:bg-red-500/30"
                                                        : "bg-red-50 text-red-600 hover:bg-red-100"
                                                    }`}
                                            >
                                                <Trash2 size={14} />
                                                Delete
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
};

export default ExpenseList;