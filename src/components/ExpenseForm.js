import React,{useState} from "react";

function ExpenseForm({addExpense}){

const [description,setDescription]=useState("");
const [amount,setAmount]=useState("");
const [category,setCategory]=useState("Food");

function handleSubmit(e){
e.preventDefault();

addExpense({
description,
amount:Number(amount),
category
});

setDescription("");
setAmount("");
}

return(

<form onSubmit={handleSubmit}>

<input
placeholder="Description"
value={description}
onChange={(e)=>setDescription(e.target.value)}
required
/>

<input
type="number"
placeholder="Amount"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
required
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

);
}

export default ExpenseForm;