// //Expense Tracker App

// const Expenes =[
//     {item:"Food", amount:2000},
//     {item:"Data", amount:3000},
//     {item:"transportation", amount:600},
//     {item:"pen", amount:100},
//     {item:"lighter", amount:300}
// ]

// const totalExpense = Expenes.reduce((acumulator, sum) => (
//  acumulator + sum.amount
// ),0)

// const fullexpenses =Expenes.map((expense)=>(
//    {
//     ...expense,
//     category: expense.item ==="Food"? "food": "others"


//    } 
// ))

// const food = fullexpenses.filter((filter)=> filter.category === "others")

// const UpdateExpense= [...fullexpenses, {item: "Outing", amount:30000, category:"Life-style"}]

// console.log("from totalExpens",totalExpense)
// console.log("from Full Expens",fullexpenses)
// console.log("from food", food)
// console.log("updated Expense", UpdateExpense)


// Day 2
//////////////////////////////////////////////

// const expenes =[
//     {item:"Food", amount:2000},
//     {item:"Data", amount:3000},
//     {item:"transportation", amount:600},
//     {item:"pen", amount:100},
//     {item:"lighter", amount:300}
// ]





// const data = expenes.map((items)=>({
// ...items,
// category: items.item === "Food" ? "food" : "others",
// discount: items.amount * 0.9


// }))




// const filertedExpense = data.filter((items)=> items.category ==="others")


// const totalAmount =data.reduce((sum, item) => {
//     return sum + item.amount 
// }, 0)

//  const fullData =data.map((item)=>({
//     ...data,
//     totalAmount: totalAmount

//  }))

//  const updatedExpense =[...data, {item:"Smartphone", amount:30000, category:"gadget", discount: 30000*0.9}]


// console.log("Full items", data)
// console.log("FilteredExpense", filertedExpense)
// console.log("Full Data", fullData)
// console.log("new expense", updatedExpense)


// DAY 3
///////////////////////////////////////////////////
const expenes =[
    {item:"Food", amount:2000},
    {item:"Data", amount:3000},
    {item:"transportation", amount:600},
    {item:"pen", amount:100},
    {item:"lighter", amount:300}
]



const updateExpense = expenes.map((item) =>({
    ...item,
    category: item.item === "Food"? "Food" :"Others",
    discount: item.amount * 0.9,
    quantity:1,
   
}))
 const totalAmount = updateExpense.reduce((sum, item)=>{
    return sum += item.amount
 }, 0)

const modifiedExpense = {
    items: [...updateExpense],
    totalAmount: totalAmount
}



const otherItems = modifiedExpense.items.filter((item) => item.category === "Others")
const foodItems = modifiedExpense.items.filter((item) => item.category === "Food")

const addNewItem = [...modifiedExpense.items, {item:"Outing", price: 30000, category:"LifeStyle", discount: 30000*0.9}]


console.log("Category of Others:", otherItems);
console.log("Category of food",foodItems)
console.log("Added items", addNewItem)




