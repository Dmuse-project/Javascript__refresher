// ARRAYS PROTOTYPING

console.log("Arrays Projects")

const color= ["red", "white", "blue","green", "purple","violet"]

const copyColor=color.slice()
console.log(copyColor)
 const delColor =copyColor.splice(1, 1)
  console.log("Form del color",delColor)
  console.log("from copy color",copyColor)

  const score =[10,-20,5,300,3600,1, 0, 9]
  const copyScore =score.slice()
  console.log(copyScore)
  const sortScore = copyScore.sort()
  console.log(sortScore)

// OBEJECT PROTOTYPE
console.log("OBJECT PROTOTYPE");
const comments ={
    user:"Daniel",
    Age:"24",
    comment:"I need money in my life. I'm working on my Self."
}

console.log(comments.user);

comments.tweak = "i am tweaking"
console.log("from updated comment:", comments);

//LOOPS

for(let i = 0; i<=10; i+=2){
    console.log("loop", i)
}
const animals =["lions", "tiger", "bears"]
for(let i =0; i<animals.length; i++){
    console.log(i,animals[i])
}

for(let i=animals.length-1; i>=0; i--){
    console.log(i, animals[i])
}




const seatingChart =[
    ["Kristen", "Erik", "Namita"],
    ["Geoffery", "Juanita", "Antonio", "Kevin"],
    ["Yuma", "SaKura", "Jack","Erika"]
]

for(let i =0; i < seatingChart.length; i++){
    console.log(`Row ${i+1}, ${seatingChart[i]}`)

    const rows = seatingChart[i]

    for(let j= 0; j < rows.length; j++){
        console.log(j, rows[j])
    }
}

// WHILE LOOP

let num = 0
while (num < 10){
console.log(num);
num++;
}


const SECRET = "Lordmuse"
let guess = prompt("enter the secret code...");

while(guess !== SECRET){
    if(guess === "q"){
        break;
    }
    guess=prompt("enter the secret code")
    console.log("Try again!")
    
}
if(guess === "q"){
console.log("You quit")
}else{
    console.log("congratulations you Got the Secret!")
}



const lucky = "kingmuse"
let attempt =1;

let question = prompt("Enter a random word")

while(question !== lucky){
    attempt++;
    if (question === "q"){
        break;
    }

    if(question !== lucky){

 for(let i = 1; i < 3; i++ ){
question = prompt("Enter a another random word.")
if(question === lucky){
  
     console.log(`You passed the game on trial congratulation in ${attempt} attempts`)
       break;
}

    } 
    if(question !== lucky){
        console.log("You failed the game!")
        break;
    }

    }
    

 
}
if(question === "q"){
    console.log("You quit the game")
} else{
 console.log("You passed the game congratulation you are out of the loop")

}



let maximum = parseInt(prompt("Enter a random number"));
let count = 1

while(!maximum){
    maximum = parseInt(prompt("Enter a random number"));
}

const target = Math.floor(Math.random() * maximum) + 1
console.log("Answer", target)

while(parseInt(maximum) !== target){
     count ++;
     if(maximum === "q"){
        break
     }

     if(maximum > target){
        maximum = prompt("Value to high. Enter another Number.")
     }else{
         maximum = prompt("Value to low. Enter another Number.")
     }
}
    
if(maximum === "q"){
    console.log("You quit!")
}{
    console.log("CONGRATULATION YOU WON!!")
    console.log(`It took you ${count} attempt`)
}


// FOR OF LOOP

const subreddits=["Cringe","books", "Chicken","funny","pics"]
for(let sub of subreddits){
    console.log(sub)
}

// NESESTED LOOPS
const seatChart=[
    ["Kristen", "Erik", "Namita"],
    ["Geoffery", "Juanita", "Antonio", "Kevin"],
    ["Yuma", "sakura", "Jack", "Erika"],
]

for(let row of seatChart){
    console.log(`individial rows: ${row} `)
    for(let column of row){
        console.log(`column indivial rows: ${column}`)
    }
}




