const ExpenseList = ({ expenses, onDeleteExpense, onEditExpense }) => {

    const getCategoryStyle = (category) => {
        const styles = {
            Food: "bg-orange-100 text-orange-700",
            Travel: "bg-blue-100 text-blue-700",
            Shopping: "bg-purple-100 text-purple-700",
            Others: "bg-gray-100 text-gray-700",
        };

        return styles[category] || "bg-green-100 text-green-700";
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm">

            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-xl font-semibold text-gray-800">
                        Recent Expenses
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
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
                        <tr className="border-b border-gray-200 text-gray-500 text-sm">
                            <th className="py-3 px-2">Expense</th>
                            <th className="py-3 px-2">Category</th>
                            <th className="py-3 px-2">Amount</th>
                            <th className="py-3 px-2 text-center">Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {expenses.length === 0 ? (

                            <tr>
                                <td
                                    colSpan="4"
                                    className="text-center py-12"
                                >
                                    <p className="text-gray-400 text-4xl mb-3">
                                        ₹
                                    </p>

                                    <p className="text-gray-600 font-medium">
                                        No expenses found
                                    </p>

                                    <p className="text-sm text-gray-400 mt-1">
                                        Your transactions will appear here.
                                    </p>
                                </td>
                            </tr>

                        ) : (

                            expenses.map((expense) => (

                                <tr
                                    key={expense._id}
                                    className="border-b border-gray-100 hover:bg-gray-50 transition"
                                >

                                    <td className="py-4 px-2 font-medium text-gray-800">
                                        {expense.title}
                                    </td>

                                    <td className="py-4 px-2">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryStyle(expense.category)}`}>
                                            {expense.category}
                                        </span>
                                    </td>

                                    <td className="py-4 px-2 font-semibold text-gray-800">
                                        ₹{Number(expense.amount).toFixed(2)}
                                    </td>

                                    <td className="py-4 px-2">

                                        <div className="flex justify-center gap-2">

                                            <button
                                                onClick={() => onEditExpense(expense)}
                                                className="bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-blue-100 transition"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => onDeleteExpense(expense._id)}
                                                className="bg-red-50 text-red-600 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-red-100 transition"
                                            >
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