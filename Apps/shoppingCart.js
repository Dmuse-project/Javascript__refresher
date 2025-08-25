// // A SIMPLE SHOOPING CART.

// const products = [
//     {id:1, name:"Latop", price:4000},
//     {id:2, name:"Cap", price:400},
//     {id:3, name:"Watch", price:2000},
//     {id:4, name:"Bicycle", price:1500},
//     {id:5, name:"Egg", price:3000}
// ]


// let cart =[];

// ///////////////HELPER FUNCTIONS

// // Search products
// const SearchProducts =(query) =>{
//     const results = products.filter((product) => {
//      return product.name.toLowerCase().includes(query.toLowerCase())
//     })

//     if(results.length === 0){
//         console.log("No product found")
//     }else{
//         console.log("Search Results:")
//         for(let {id, name, price} of results) {
//             console.log(`Id:${id} | ${name} - $${price}`)
//         }
//     }

// }
// // 2. Add product to cart
// const addToCart= (productId) => {
//     const product = products.find(p => p.id === productId)
//     if(product){
//         cart =[...cart, {...product}]
//         console.log(`${product.name} added to cart.`)
//     } else{
//         console.log("Product not Found.")
//     }
// }

// // remove from cart

// const removeFromCart=(productId) => {
//     const beforeLength = cart.length;
//     cart = cart.filter(item => item.id !== productId)
    
//     if(cart.length < beforeLength){
//         console.log(`Product with ID ${productId} removed.`)
//     }else{
//         console.log("Item not found in cart.")
//     }
        
    
// }

// // 4.view cart
// const viewCart= ()=>{
//     if(cart.length === 0){
//         console.log("Your cart is empty.")
//         return;
//     }
// }

// console.log("Your Cart:");
// for(let {name, price} of  cart){
//       console.log(`${name} - $${price}`)
// }

// // calculate total with reduce
// let total =cart.reduce((sum, item)=>{
//     return sum + item.price
// }, 0)

// // Apply discount
//  if(total > 100){
//     let discountedTotal = total * 0.9; // 10% off
//     console.log(`Total: $${total} (10% discount applied $${discountedTotal})`)
//  }else{
//     console.log(`Total: $${total}`)
//  }

//  // ======== DEMO FLOW +=======

//  SearchProducts("Laptop")

//  // Add Pproducts to cart
//  addToCart(2);
//  addToCart(3);
//  addToCart(1);

//  // View cart
//   viewCart();

// //   Remove product
// removeFromCart(3);

// // View updated cart
// viewCart();
 
//DAY 2 A SIMPLE SHOPPING CHART

//////////////////////////////////////////////////////////////////////
// const products = [
//   { id: 1, name: "Laptop", price: 500, category: "Electronics" },
//   { id: 2, name: "Phone", price: 300, category: "Electronics" },
//   { id: 3, name: "Headphones", price: 50, category: "Accessories" },
//   { id: 4, name: "Shoes", price: 80, category: "Fashion" }
// ];


// let cart = []


/////////// HELPPER FUCTION //////////

// // Search functon

// const searchProducts = (query) =>{
//      const findProduct = products.filter((item) => {
//        if(query.trim().length === 0){
//         return [];
//        }
//         let q =String(query).toLowerCase()

//         return item.name.toLowerCase().includes(q)     
   
//      })

//      if(findProduct.length > 0){
//         for(let {name, id, price} of findProduct){
//             console.log(`Found product:${name} with an id of:${id} and a price of N${price}`)
//         }

        
//         return 
//      }else{
//         console.log("Nothing Matched")
//      }
 

// }


// // Add to cart

// const addToCart = (productId) =>{
//     const product = products.find((item)=> item.id === productId)
//     if(!product){
//         console.log("This product does not exist")
//         return
//     }

//     let cartItem = cart.find((item) => item.id === productId)

//     if(cartItem){
//         cartItem.quantity += 1
//     }else{
//         cart.push({...product, quantity:1})
//     }
//     console.log(`${product.name}  added to cart. total items in cart: ${cart.length}`)
//     // console.log("form cartItems:",cartItem)

// }

// // View Cart

// const viewCart =() => {
//     if(cart.length === 0){
//         console.log("Empty Cart!")
//         return [];
//     }else{
        
//         const cartItems = cart.map((item)=> {
//             return{
//         name:item.name,
//         quantity:item.quantity,
//         price:item.price,
//         totalAmount:item.price * item.quantity
//             }
//         })
//         console.log("view cart...", cartItems)
//         return cartItems
        
//     }


// }

// // Delete cart

// const removeFromCart = (productId) => {
//     const product = cart.find((item)=> item.id === productId)
//     if(!product){
//         console.log("this product does not exist")
//         return;
//     }

//     cart = cart.filter((item) =>item.id !== productId)
//     console.log(`You successfully deleted: ${product.name} with an id of ${productId}`)
//     return 

// }


//  // ======== DEMO FLOW +=======

//  searchProducts("Laptop")

//  // Add Products to cart
//  addToCart(2);
//  addToCart(3);
//  addToCart(1);
//  addToCart(1);

//  // View cart
//   viewCart();

// //   Remove product
// removeFromCart(3);

// // View updated cart
// viewCart()




//DAY 3 SHOPPING CART
//////////////////////////////////////////////////////

const products = [
  { id: 1, name: "Laptop", price: 500, category: "Electronics" },
  { id: 2, name: "Phone", price: 300, category: "Electronics" },
  { id: 3, name: "Headphones", price: 50, category: "Accessories" },
  { id: 4, name: "Shoes", price: 80, category: "Fashion" }
];
 
let cart =[];



///////////////////////// SEARCH FUNCTIONALITY //////////////

const searchCart = (query) => {
// find product
 const findProduct = products.filter((item) => {
// checking to see if the input is empty.

    if(query.trim().length === 0){
        console.log("Empty Input")
        return [];
    }
// comparing the query to that of the array
    let q = String(query).toLowerCase()
    return item.name.toLowerCase().includes(q)
 })


 if(findProduct.length > 0){
    for(let {name, price, id} of findProduct){
        console.log(`Found product: ${name} with an Id of ${id} and price of N${price}`)
    }
    return
 }else{
    console.log("NOTHING MATCHED")
 }


}

///////////////////// ADD TO CART //////////////

const addToCart= (productId) => {
// Checking if product exixi
    const product = products.find((item)=> item.id === productId)
    if(!product){
        console.log("Product Not found!")
        return
    }
     cartItem =cart.find((item) => item.id === productId)
     
     if(cartItem){
         cartItem.quantity +=1 
     }else{
        
     cart.push({...product, quantity:1})
     }
      console.log(`${product.name}  added to cart. total items in cart: ${cart.length}`)
     

}

//////////////////// VIEW CART ////////////////
   const viewCart= () => {
    if (cart.length === 0){
    return []

    }else{
        const cartItems = cart.map((item) => {
            return{
                name:item.name,
                price:item.price,
                id:item.id,
                quantity: item.quantity,
                totalAmount: item.price * item.quantity,
            }
        })
        console.log("view cart...", cartItems)
        return cartItems
    }
    

   }

//////////////////// DELETE CART //////////////
const deleteCart = (productId) => {
   const product = cart.find((item)=> item.id === productId)
    if(!product){
        console.log("Product Not found!")
        return
    }
    cart = cart.filter((item) => item.id !== productId)
     console.log(`You successfully deleted: ${product.name} with an id of ${productId}`)
    return
}


 // ======== DEMO FLOW +=======

 searchCart("Laptop")

 // Add Products to cart
 addToCart(2);
 addToCart(3);
 addToCart(1);
 addToCart(1);

 // View cart
  viewCart();

//   Remove product
deleteCart(3);

// View updated cart
viewCart()

