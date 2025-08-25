// // Student Grade Analyzer
// const Student = [
//     {name:"Daniel", score:100, id:1},
//     {name:"Nzube", score:85, id:2},
//     {name:"David", score:60,id:3},
//     {name:"John", score:50, id:4},
//     {name:"kane", score:60, id:5},
//     {name:"Mercy", score:80, id:6},
//     {name:"Faith", score:30,id:7},
//     {name:"Favour", score:80, id:8},
//     {name:"Michelle", score:75, id:9},
//     {name:"Ella", score:100, id:10},
// ]

// const result =Student.map((people)=>({
//     ...people,
//     grade:people.score >= 75 ? "A" : people.score >=65 ? "B" : people.score >=50 ? "C" : "Failed"
// }
// ))

// const passed =result.filter((pass) => pass.score >= 50 )
// const failed =result.filter((failed) => failed.score < 50 )

// const average = result.reduce((accumlator, currNum)=> accumlator + currNum.score, 0) / result.length

// console.log(result)
// console.log("people that passed: ",passed)
// console.log("people that failed:",failed)
// console.log("Average:", average)
// console.log("Length of array",result.length)




// // Day 2
// ///////////////////////////////////////
// const student = [
//     {name:"Daniel", score:100, id:1},
//     {name:"Nzube", score:85, id:2},
//     {name:"David", score:60,id:3},
//     {name:"John", score:50, id:4},
//     {name:"kane", score:60, id:5},
//     {name:"Mercy", score:80, id:6},
//     {name:"Faith", score:30,id:7},
//     {name:"Favour", score:80, id:8},
//     {name:"Michelle", score:75, id:9},
//     {name:"Ella", score:100, id:10},
// ]

// const studentResult= student.map((data)=>({
// ...data,
// grade:data.score >= 75 ? "A": data.score >=65 ? "B" : data.score >=50 ? "C": "Failed"
// }))

// const passed = studentResult.filter((pass)=>pass.score >= 50)
// const failed = studentResult.filter((fail)=>fail.score < 50)

// console.log(studentResult)
// console.log("Student who passed", passed)
// console.log("Student who Failed", failed)


//DAY 3
///////////////////////////////////////////////////////
// STUDENT GRADE ABALYZER.


const student = [
    {name:"Daniel", score:100, id:1},
    {name:"Nzube", score:85, id:2},
    {name:"David", score:60,id:3},
    {name:"John", score:50, id:4},
    {name:"kane", score:60, id:5},
    {name:"Mercy", score:80, id:6},
    {name:"Faith", score:30,id:7},
    {name:"Favour", score:80, id:8},
    {name:"Michelle", score:75, id:9},
    {name:"Ella", score:100, id:10},
]

const modifiedData = student.map((data)=>({
    ...data,
    grade: data.score >= 75 ?"A": data.score >= 60?"B":data.score >=50 ?"C":"Failed"
}))

const passed = modifiedData.filter((pass) => pass.score >= 50)
const failed = modifiedData.filter((failed) => failed.score < 50)

console.log("modified data", modifiedData)
console.log("Student who passed:", passed)
console.log("Student who failed:", failed)
