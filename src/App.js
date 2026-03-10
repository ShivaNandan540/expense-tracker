import React, { useState, useEffect } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import "./App.css";

ChartJS.register(ArcElement, Tooltip, Legend);

function App() {

const [user, setUser] = useState(localStorage.getItem("user"));
const [name, setName] = useState("");

const [description, setDescription] = useState("");
const [amount, setAmount] = useState("");
const [category, setCategory] = useState("Food");
const [expenses, setExpenses] = useState([]);

useEffect(() => {
const saved = JSON.parse(localStorage.getItem("expenses"));
if (saved) setExpenses(saved);
}, []);

useEffect(() => {
localStorage.setItem("expenses", JSON.stringify(expenses));
}, [expenses]);

function login(e){
e.preventDefault();
localStorage.setItem("user",name);
setUser(name);
}

function logout(){
localStorage.removeItem("user");
setUser(null);
}

function addExpense(e){
e.preventDefault();

if(!description || !amount) return;

const newExpense={
description,
amount:Number(amount),
category
};

setExpenses([...expenses,newExpense]);

setDescription("");
setAmount("");
}

function deleteExpense(index){
setExpenses(expenses.filter((_,i)=>i!==index));
}

const total = expenses.reduce((sum,e)=>sum+e.amount,0);

const categoryTotals={};
expenses.forEach(e=>{
categoryTotals[e.category]=(categoryTotals[e.category]||0)+e.amount;
});

const data={
labels:Object.keys(categoryTotals),
datasets:[
{
data:Object.values(categoryTotals),
backgroundColor:[
"#ff6384",
"#36a2eb",
"#ffce56",
"#4bc0c0",
"#9966ff",
"#ff9f40"
],
borderWidth:1
}
]
};

if(!user){

return(

<div className="login-container">

<h1>Expense Tracker</h1>

<form onSubmit={login}>

<input
placeholder="Enter your name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<button>Login</button>

</form>

</div>

);

}

return(

<div className="container">

<div className="top-bar">

<h2>Welcome, {user} 👋</h2>

<button className="logout" onClick={logout}>
Logout
</button>

</div>

<h1>Expense Tracker</h1>

<h2 className="total-card">
Total Spent: ₹{total}
</h2>

<form onSubmit={addExpense}>

<input
placeholder="Description"
value={description}
onChange={(e)=>setDescription(e.target.value)}
/>

<input
type="number"
placeholder="Amount"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
/>

<select
value={category}
onChange={(e)=>setCategory(e.target.value)}
>

<option>Food</option>
<option>Transport</option>
<option>Shopping</option>
<option>Other</option>

</select>

<button>Add Expense</button>

</form>

{expenses.length>0 &&(

<div className="chart">

<Pie
data={data}
options={{
plugins:{legend:{position:"bottom"}}
}}
/>

</div>

)}

<ul>

{expenses.map((expense,index)=>(

<li key={index}>

<span>
💳 {expense.description} - ₹{expense.amount} ({expense.category})
</span>

<button onClick={()=>deleteExpense(index)}>
Delete
</button>

</li>

))}

</ul>

</div>

);

}

export default App;