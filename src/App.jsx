import { useState ,useEffect} from "react";
function App()
{
  const[text,setText]=useState("");
  const[number,setNumber]=useState("");
  const[transaction,setTransaction] = useState([]);
  const[filter ,setFilter] =useState("all");
  useEffect(() => {
    const saveData = JSON.parse(localStorage.getItem("transaction"));
    if(saveData)
    {
      setTransaction(saveData);
    }
  },[]);
  useEffect (() =>
  {
    localStorage.setItem("transaction",JSON.stringify(transaction));
  },[transaction]);
  function handlechange(e)
  {
        e.preventDefault();
    if(text.trim() === ""|| number.trim() === "")
    {
      alert("please enter the item & amount");
      return;
    }
    const newTransaction ={
    id : Date.now(),
    text :text,
    amount : Number(number)

  };

  setTransaction([...transaction, newTransaction]);
  setText("");
  setNumber("");
}
const balance = transaction.reduce(
  (acc,item) => acc + item.amount,0 
);
const filtertrans = transaction.filter((item)=>{
  if(filter === "income") return item.amount > 0;
  if(filter === "expense") return item.amount < 0;
return true;
});
  return(
    <div style={{textAlign : "center"}}>
      <h1> EXPENSE TRACKER</h1>
      <h3  style={{color : balance >= 0 ? "green" : "red"}}>balance:${balance}</h3>
           <form onSubmit={handlechange}>
            <input 
             type = "text"
             value = {text}
             placeholder="enter item name:"            
             onChange ={(e)=>setText(e.target.value)}
            />
            <input 
              type = "number"
              value = {number}
              placeholder = "enter the amount:(+ income/ - expense)"              
              onChange={(e)=>setNumber(e.target.value)}
              />
               <button type = "submit">ADD</button>
    
           </form>
           <br />
            <button  onClick ={()=> setFilter("all")}>ALL</button>
            <button onClick = {()=> setFilter("income")}>INCOME </button>
            <button onClick = {()=> setFilter("expense")}>EXPENSE</button>
           <h4> History: </h4>
           {filtertrans.map((item)=>(
                <p key ={item.id}>{item.text}  {item.amount}</p>
                ))}
          </div>
  )
}export default App