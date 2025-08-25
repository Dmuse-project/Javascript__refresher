// TODO APP!

const todoList= []

let todo = prompt("Welcome what Todo do you want to do today")

while(todo){
    if(todo ==="q" || todo ==="quit"){
        break;
    }

    if(todo !==  null){

        todo = prompt("navigation: type new, list, delete, and q or quit to create an new todo, view, delete or quit the app.")
        if(todo ==="new" || todo === "list" ||todo  ==="delete" || todo=== "q"|| todo==="quit"){

        
        if(todo === "new"){
            todo = prompt("Enter a new todo")
         todoList.push(todo)
        console.log("form our new todo", todoList)
        todo=prompt("Enter list to view your newly added Todo.")

        }

        if(todo === "list"){
            for(let i =0; i < todoList.length; i++){
                console.log("******************************")
                console.log(`${i} ${todoList[i]}`)
                console.log("******************************")
                  
            }
             todo=prompt("Enter delete to delete todo or new to create Todo.")
        }

        if(todo === "delete"){
            todo= parseInt(prompt("Enter the index Number you what to delete"))
            todoList.splice(todo, 1)
            console.log("form our updated todo", todoList)
             todo=prompt("Enter list to view todo to or new to create Todo.")
        }
    }
    while(todo !=="new" || todo !=="list" || todo !=="delete"|| todo=== "q"|| todo==="quit")  {
        todo= prompt("Enter a valid navigation to start app:(new, list, delete & q or quit to exit")

        if(todo ==="new" || todo === "list" ||todo  ==="delete"){
               if(todo === "new"){
            todo = prompt("Enter a new todo")
         todoList.push(todo)
        console.log("form our new todo", todoList)
            todo=prompt("Enter list to view your newly added Todo.")

        }

        if(todo === "list"){
            for(let i =0; i < todoList.length; i++){
                console.log("******************************")
                console.log(`${i} ${todoList[i]}`)
                console.log("******************************")
            }
             todo=prompt("Enter delete to delete todo or new to create Todo.")
        }

        if(todo === "delete"){
            todo= parseInt(prompt("Enter the index Number you what to delete"))
            todoList.splice(todo, 1)
            console.log("form our updated todo", todoList)

             todo=prompt("Enter list to view todo to or new to create Todo.")
        }
        }
        
        if(todo ==="q" || todo=== "quit"){
            break;
        }
    }
      

        
    }
}

if(todo === "q" || todo === "quit"){
    console.log("You Quit!")
}else{
    console.log("We are out of the app!")
}

