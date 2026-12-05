import {
    Pencil,
    Trash2,
    Receipt,
    ShoppingBag,
    Utensils,
    Car,
    MoreHorizontal,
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
                ? "bg-orange-500/15 text-orange-400 border-orange-500/20"
                : "bg-orange-50 text-orange-600 border-orange-100",

            Travel: darkMode
                ? "bg-blue-500/15 text-blue-400 border-blue-500/20"
                : "bg-blue-50 text-blue-600 border-blue-100",

            Shopping: darkMode
                ? "bg-purple-500/15 text-purple-400 border-purple-500/20"
                : "bg-purple-50 text-purple-600 border-purple-100",

            Others: darkMode
                ? "bg-gray-700/50 text-gray-300 border-gray-600"
                : "bg-gray-100 text-gray-600 border-gray-200",

        };

        return styles[category] || (
            darkMode
                ? "bg-green-500/15 text-green-400"
                : "bg-green-50 text-green-600"
        );

    };


    const getCategoryIcon = (category) => {

        switch (category) {

            case "Food":
                return <Utensils size={15} />;

            case "Travel":
                return <Car size={15} />;

            case "Shopping":
                return <ShoppingBag size={15} />;

            default:
                return <MoreHorizontal size={15} />;

        }

    };


    return (

        <div className={`rounded-2xl p-6 border shadow-sm transition-all duration-300 ${darkMode
                ? "bg-[#151524] border-gray-800"
                : "bg-white border-gray-100"
            }`}>


            {/* HEADER */}

            <div className="flex items-center justify-between mb-7">

                <div>

                    <h2 className={`text-xl font-bold ${darkMode ? "text-white" : "text-gray-900"
                        }`}>
                        Recent Expenses
                    </h2>

                    <p className="text-sm text-gray-400 mt-1">
                        Your latest transactions
                    </p>

                </div>


                <div className="bg-purple-100 text-purple-700 px-3 py-2 rounded-xl text-xs font-bold">
                    {expenses.length} Records
                </div>

            </div>


            {/* TABLE */}

            <div className="overflow-x-auto">

                <table className="w-full text-left min-w-[480px]">

                    <thead>

                        <tr className={`border-b text-xs uppercase tracking-wider ${darkMode
                                ? "border-gray-700 text-gray-500"
                                : "border-gray-100 text-gray-400"
                            }`}>

                            <th className="py-4 px-2 font-semibold">
                                Expense
                            </th>

                            <th className="py-4 px-2 font-semibold">
                                Category
                            </th>

                            <th className="py-4 px-2 font-semibold">
                                Amount
                            </th>

                            <th className="py-4 px-2 text-center font-semibold">
                                Actions
                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {expenses.length === 0 ? (

                            <tr>

                                <td colSpan="4" className="text-center py-16">

                                    <div className={`w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center ${darkMode
                                            ? "bg-gray-800"
                                            : "bg-purple-50"
                                        }`}>

                                        <Receipt
                                            size={30}
                                            className="text-purple-400"
                                        />

                                    </div>

                                    <p className={`font-semibold ${darkMode ? "text-gray-200" : "text-gray-700"
                                        }`}>
                                        No expenses found
                                    </p>

                                    <p className="text-sm text-gray-400 mt-2">
                                        Your transactions will appear here.
                                    </p>

                                </td>

                            </tr>

                        ) : (

                            expenses.map((expense) => (

                                <tr
                                    key={expense._id}
                                    className={`border-b transition-all duration-200 ${darkMode
                                            ? "border-gray-800 hover:bg-gray-800/40"
                                            : "border-gray-100 hover:bg-purple-50/50"
                                        }`}
                                >


                                    {/* TITLE */}

                                    <td className="py-5 px-2">

                                        <p className={`font-semibold text-sm ${darkMode ? "text-gray-200" : "text-gray-800"
                                            }`}>
                                            {expense.title}
                                        </p>

                                    </td>


                                    {/* CATEGORY */}

                                    <td className="py-5 px-2">

                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border ${getCategoryStyle(expense.category)}`}>

                                            {getCategoryIcon(expense.category)}

                                            {expense.category}

                                        </span>

                                    </td>


                                    {/* AMOUNT */}

                                    <td className={`py-5 px-2 font-bold text-sm ${darkMode ? "text-white" : "text-gray-900"
                                        }`}>

                                        ₹{Number(expense.amount).toFixed(2)}

                                    </td>


                                    {/* ACTIONS */}

                                    <td className="py-5 px-2">

                                        <div className="flex items-center justify-center gap-2">


                                            <button
                                                type="button"
                                                onClick={() => onEditExpense(expense)}
                                                title="Edit Expense"
                                                aria-label={`Edit ${expense.title}`}
                                                className={`w-9 h-9 flex items-center justify-center rounded-xl transition-all duration-200 hover:scale-105 ${darkMode
                                                        ? "bg-blue-500/15 text-blue-400 hover:bg-blue-500/30"
                                                        : "bg-blue-50 text-blue-600 hover:bg-blue-100"
                                                    }`}
                                            >

                                                <Pencil size={16} />

                                            </button>


                                            <button
                                                type="button"
                                                onClick={() => onDeleteExpense(expense._id)}
                                                title="Delete Expense"
                                                aria-label={`Delete ${expense.title}`}
                                                className={`w-9 h-9 flex items-center justify-center rounded-xl transition-all duration-200 hover:scale-105 ${darkMode
                                                        ? "bg-red-500/15 text-red-400 hover:bg-red-500/30"
                                                        : "bg-red-50 text-red-600 hover:bg-red-100"
                                                    }`}
                                            >

                                                <Trash2 size={16} />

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