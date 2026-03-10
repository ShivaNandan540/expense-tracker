import React from "react";
import {Pie} from "react-chartjs-2";
import {Chart as ChartJS,ArcElement,Tooltip,Legend} from "chart.js";

ChartJS.register(ArcElement,Tooltip,Legend);

function ExpenseChart({expenses}){

const categoryTotals={};

expenses.forEach(e=>{
categoryTotals[e.category]=(categoryTotals[e.category]||0)+e.amount;
});

const data={
labels:Object.keys(categoryTotals),
datasets:[{
data:Object.values(categoryTotals)
}]
};

return(

<div style={{width:"400px",margin:"auto"}}>
<Pie data={data}/>
</div>

);
}

export default ExpenseChart;