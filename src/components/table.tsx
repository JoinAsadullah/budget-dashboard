'use client'
import {useState} from "react";

import transactions from "@/components/transactions.js";

export default function Table({ month }: any) {

    const [page, setPage] = useState(1);


    return (
        <section className=" bg-white p-2">
                <h3 className="uppercase font-bold text-gray-500 text-sm mr-4 p-2">Transactions this month</h3>
            <div className="overflow-x-auto bg-white">
                <table className="w-full text-sm text-left text-gray-700">
                    <thead className="text-xs uppercase bg-gray-100">
                        <tr>
                            <th scope="col" className="px-2 py-3 w-[50px]">PAYEE</th>
                            <th scope="col" className="px-2 py-3">DATE</th>
                            <th scope="col" className="px-2 py-3">AMOUNT</th>
                            <th scope="col" className="px-2 py-3">CATEGORY</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.length === 0 ? (
                            <tr><td colSpan={10} className="p-2">No data found...</td></tr>
                        ) : (
                            transactions
                                .filter((data:any) =>{
                                if(data.date.includes(month)) return data;
                                })
                            .slice(page*5, 5 + (page*5))
                            .map((record: any, index: number) => (
                            <tr key={index} className="border-b border-gray-200 h-10 hover:bg-gray-100 cursor-pointer">
                                <td className="px-2 py-4 whitespace-nowrap">{record.payee}</td>
                                <td className="px-2 py-4 whitespace-nowrap">{record.date}</td>
                                <td className="px-2 py-4 whitespace-nowrap">{record.amount}</td>
                                <td className="px-2 py-4 whitespace-nowrap">{record.category}</td>
                            </tr>
                        )))}
                    </tbody>
                </table>
                <div>
                    <div className="flex justify-between items-center p-4">
                        {Array.from(
                            { length: Math.ceil(
                                transactions.filter((data: any) => data.date.includes(month)).length / 5
                            ) },
                            (_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setPage(index + 1)}
                                    className={`px-2`}
                                >
                                    {index + 1}
                                </button>
                            )
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}