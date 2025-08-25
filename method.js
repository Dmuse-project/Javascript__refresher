// ARRAY METHODS

 const movies =[
    {title:"Amedeus", score: 99, id:"1"},
    {title:"Stand by me", score: 85, id:"2"},
    {title:"Parasite", score: 95, id:"3"},
    {title:"Alien", score: 90, id:"4"},
 ]
//  For Each method
 movies.forEach((movie) => {
 console.log(`${movie.title} - ${movie.score}`)
 })

 //Map Method 
 const bestMovies =movies.map((films) => {
    return console.log(`index ${films.id} - title: ${films.title.toUpperCase()} - score: ${films.score}`)
 })

//  SetTimeout()
 setTimeout(()=>{
    console.log("Hello!!! from  me  after 3 seconds",)
 }, 3000)

// SetInterval ()
const notify = setInterval(()=>{
    console.log("You have a notifiation from Me, every 5 second ", Math.floor(Math.random()*10)+1)
},5000)

// ClearInterval
clearInterval(notify)

// Filter method.
 const highestRated = movies.filter((movie)=> {
    return movie.score >= 95
 })
 
 console.log(highestRated)

 const deletedMovies = movies.filter((movie) => movie.id !== "3")
 console.log(deletedMovies)


 // Reduce Method
 price = [20, 30, 40,45, 50, 6, 7, 8, 9,]

 const totalSum = price.reduce(( Accumlator, currNum)=>{
    return Accumlator + currNum
 })
 console.log(totalSum)


// Sort Method
