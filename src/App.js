import ExpenseItem from "./components/ExpenseItem.js";
function App() {
  const expenses = [
    {
      id:1, title:"Insurance", date: new Date(2024,7,20), price:"50", location:"Banglore"},
    {
      id:2, title:"Book", date: new Date(2024,8,10), price:"100", location:"Delhi"},
    {
      id:3, title:"Pen", date: new Date(2024,10,3), price:"5", location:"Hydrabad"},
    {
      id:4, title:"laptop", date: new Date(2024,11,6), price:"1000", location:"Mumbai"},
  ];
  return (
    <div>
      <h1>Lets Get Started</h1>
        {expenses.map((expense)=>{
          return <ExpenseItem 
            key={expense.id}
            title={expense.title} 
            date={expense.date} 
            price={expense.price}
            location={expense.location}
          />  
        })}
      </div>
    );
  }

  export default App;
