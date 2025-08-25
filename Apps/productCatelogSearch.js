// // PRODUCT CATELOG SEARCH
//  const product = [
//     {id:1,  name:"shoe", price:"1000"},
//     {id:2,  name:"soap", price:"2500"},
//     {id:3,  name:"silppers", price:"3000"},
//     {id:4,  name:"school bage", price:"2000"},
//     {id:5,  name:"sugar", price:"500"},
//     {id:6,  name:"skipping rop", price:"500"},
//     {id:7,  name:"sccirsos", price:"500"},
//     {id:8,  name:"scorn crown", price:"500"},
//  ]

//  const filterProduct = product.filter((filteredPrice)=>(
//  filteredPrice.price <= 1000
//  ))

//  const discount = product.map((percent)=>(
// {
//     ...percent,
//     discount:percent.price * 0.9
// }
//  ))

//  console.log("from filtered product", filterProduct)
//  console.log("from discounted product", discount)

// DAY  2
 ////////////////////////////////////////////////////////


//   const product = [
//     {id:1,  name:"shoe", price:"1000"},
//     {id:2,  name:"soap", price:"2500"},
//     {id:3,  name:"silppers", price:"3000"},
//     {id:4,  name:"school bage", price:"2000"},
//     {id:5,  name:"sugar", price:"500"},
//     {id:6,  name:"skipping rop", price:"500"},
//     {id:7,  name:"sccirsos", price:"500"},
//     {id:8,  name:"scorn crown", price:"500"},
//  ]
//   const data = product.map((items)=> {
// return {
//     ...items,
//     discount: items.price * 0.9
// }
//   })

//   const discountedProduct = data.map((item) => {
//    return {name:item.name, discount:item.discount}
//   })

//   const CheapProduct = discountedProduct.filter((item)=>item.discount <= 1000)

//   console.log("Discounted product:", discountedProduct)
//   console.log("Cheap Discounted product:", CheapProduct)


// DAY 3
  //////////////////////////////////////////////////////////


  const product = [
    {id:1,  name:"shoe", price:"1000"},
    {id:2,  name:"soap", price:"2500"},
    {id:3,  name:"silppers", price:"3000"},
    {id:4,  name:"school bage", price:"2000"},
    {id:5,  name:"sugar", price:"500"},
    {id:6,  name:"skipping rop", price:"500"},
    {id:7,  name:"sccirsos", price:"500"},
    {id:8,  name:"scorn crown", price:"500"},
 ]

const modifiedProduct = product.map((item)=>({
    ...item,
    discount:item.price *0.9
}))

const discountedProduct = modifiedProduct.map((item)=>{
    return{
        name:item.name,
        discount: item.discount
    }
})

const cheapProduct = modifiedProduct.filter((item) => item.price <= 1000)

console.log("Cheap product:", cheapProduct);
console.log("discounted product:", discountedProduct);


