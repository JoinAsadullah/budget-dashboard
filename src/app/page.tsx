'use client';
import React from "react";
import Image from "next/image";
import Table from "@/components/table";
import { Chart } from "react-google-charts";
import transactions from "@/components/transactions.js";

export default function Home() {
  const [selectedMonth, setSelectedMonth] = React.useState(0);


  const month = Array.from(
    new Set(
      transactions
        .map((t: any) => t.date.slice(0, 7))
    )
  );
  const expenses = Array.from(
    new Set(
      transactions.filter((data:any) =>{if(data.date.includes(month[selectedMonth])) return data;})
        .map((t: any) => {
          return (
            [t.category,
            parseInt(transactions.filter((data:any) =>{if(data.category.includes(t.category)) return data.amount;}).reduce((acc, curr) => acc + (curr.amount || 0), 0).toFixed(2) )
            ]
          )
        })
    )
  );
 
  const data = [
    ["Task", "Expenses"],
    ...expenses
  ];

  const handlePreviousClick = () => {
    if (selectedMonth > 0) {
      setSelectedMonth(selectedMonth - 1);
    }
  };
  const handleNextClick = () => {
    if (selectedMonth < month.length - 1) {
      setSelectedMonth(selectedMonth + 1);
    }
  }; 



  return (
    <div className="">
      <div className="flex justify-between items-center p-8 font-sans">
        <div>
          <h3 className="uppercase font-bold text-gray-500 text-sm">Budget Dashboard</h3>
        </div>
        <div>
          <div className="flex items-center"> 
            <button onClick={handlePreviousClick} className="p-4 font-bold text-blue-800 text-2xl cursor-pointer">{"<<"}</button>
            <h3 className="font-bold text-blue-800 text-2xl mx-4">{new Date(month[selectedMonth] + "-01").toLocaleString("default", { month: "long", year: "numeric" })}</h3>
            <button onClick={handleNextClick} className="p-4 font-bold text-blue-800 text-2xl cursor-pointer">{">>"}</button>
          </div>
        </div>
        <div className="w-8">
          <h3></h3>
        </div>
      </div>
      <div className="flex justify-center items-center p-4 font-sans bg-white mx-6 rounded-lg">
        <div>
          <h3 className="uppercase font-bold text-gray-500 text-sm mr-4 pt-2">Total Spent this month</h3>
        </div>
        <div>
          <h3 className="font-semibold text-black-800 text-2xl">${transactions.filter((data:any) =>{if(data.date.includes(month[selectedMonth])) return data;}).reduce((acc, curr) => acc + (curr.amount || 0), 0).toFixed(2)}</h3>
        </div>
        <div className="w-8">
          <h3></h3>
        </div>
      </div>
      <div className="flex justify-center items-center p-6 font-sans rounded-lg h-[510px]">
        <div className="w-1/2 p-2 rounded-lg bg-white h-full">
          <h3 className="uppercase font-bold text-gray-500 text-sm mr-4 pt-2">Expenses by category</h3>
          <Chart
            chartType="PieChart"
            data={data}
            width={"100%"}
            height={"400px"}
          />
        </div>
        <div className="w-1/2 p-2 rounded-lg bg-white h-full ml-4 overflow-hidden">
          <Table month={month[selectedMonth]}/>
        </div>
      </div>
      
    </div>
  );
}
