import SearchBar from "./SearchBar"

function TransactionsSesction() {
  return (
    <div className='flex flex-col w-full p-6 pt-2'>
        <div className='text-semibold text-xl'>
            <h1>Transactions | This Month</h1>
        </div>
        <div className='mt-4 flex flex-row gap-4 items-center'>
            <span className="border border-gray-300 bg-gray-300  rounded-4xl px-4 py-2 text-sm font-medium text-gray-700">
                <span>Payouts (22)</span>
            </span>
            <span className="border border-gray-300 bg-sky-700 text-white rounded-4xl px-4 py-2 text-sm font-medium">
                <span>Refunds (6)</span>
            </span>
        </div>
        <div className='bg-white rounded-md shadow-sm mt-4 p-3'>
            <div className="flex flex-row items-center justify-between">
                <div className="w-1/3 sm:w-1/3">
                    <SearchBar/>
                </div>
                <div className="flex flex-row gap-2 items-center">
                    <div className="rounded-md border border-gray-500">
                        <div className="text-md text-gray-500 px-3 py-1">
                            <select className="ml-2 outline-none">
                                <option value="newest">Newest</option>
                                <option value="oldest">Oldest</option>
                                <option value="amount_high">Amount: High to Low</option>
                                <option value="amount_low">Amount: Low to High</option>
                            </select>
                        </div>
                    </div>
                    <div className="border border-gray-500 px-2 py-1 rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                        </svg>
                    </div>
                </div>
            </div>
            <div>
                <table className="w-full mt-6">
                    <thead>
                        <tr className="text-center  bg-gray-300 text-gray-500">
                            <th className="py-2 ">Order ID</th>
                            <th className="py-2 ">Customer</th>
                            <th className="py-2 ">Amount</th>
                            <th className="py-2 ">Status</th>
                            <th className="py-2 ">Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b border-gray-200 text-center">
                            <td className="py-2 text-blue-600 ">#12345</td>
                            <td className="py-2">John Doe</td>
                            <td className="py-2">Rs. 1,234.00</td>
                            <td className="py-2 flex flex-row justify-center items-center gap-1">
                                <span className="inline-block bg-green-800 text-green-900  px-1 py-1 mr-1 rounded-full text-xs font-medium"> 
                                </span>
                                Completed
                            </td>
                            <td className="py-2">2024-06-15</td>
                        </tr>
                        <tr className="border-b border-gray-200 text-center">
                            <td className="py-2 text-blue-600 ">#12346</td>
                            <td className="py-2">Jane Smith</td>
                            <td className="py-2">Rs. 567.00</td>
                            <td className="py-2 flex flex-row justify-center items-center gap-1">
                                <span className="inline-block bg-yellow-800 text-yellow-900  px-1 py-1 mr-1 rounded-full text-xs font-medium"> 
                                </span>
                                Pending
                            </td>
                            <td className="py-2">2024-06-16</td>
                        </tr>
                        <tr className="border-b border-gray-200 text-center">
                            <td className="py-2 text-blue-600 ">#12347</td>
                            <td className="py-2">Alice Johnson</td>
                            <td className="py-2">Rs. 890.00</td>
                            <td className="py-2 flex flex-row justify-center items-center gap-1">
                                <span className="inline-block bg-red-800 text-red-900  px-1 py-1 mr-1 rounded-full text-xs font-medium">
                                </span>
                                Failed
                            </td>
                            <td className="py-2">2024-06-17</td>
                        </tr>
                        <tr className="border-b border-gray-200 text-center">
                            <td className="py-2 text-blue-600 ">#12348</td>
                            <td className="py-2">Bob Brown</td>
                            <td className="py-2">Rs. 1,234.00</td>
                            <td className="py-2 flex flex-row justify-center items-center gap-1">
                                <span className="inline-block bg-green-800 text-green-900  px-1 py-1 mr-1 rounded-full text-xs font-medium">
                                </span>
                                Completed
                            </td>
                            <td className="py-2">2024-06-18</td>
                        </tr>
                        <tr className="border-b border-gray-200 text-center">
                            <td className="py-2 text-blue-600 ">#12349</td>
                            <td className="py-2">Charlie White</td>
                            <td className="py-2">Rs. 567.00</td>
                            <td className="py-2 flex flex-row justify-center items-center gap-1">
                                <span className="inline-block bg-yellow-800 text-yellow-900  px-1 py-1 mr-1 rounded-full text-xs font-medium">
                                </span>
                                Pending
                            </td>
                            <td className="py-2">2024-06-19</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  )
}

export default TransactionsSesction