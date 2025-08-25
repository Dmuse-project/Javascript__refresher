console.log("its working and well integrated in all its glory.")
if(1+1 == 2){
    console.log("MAths stills works")
}

const age =20

if(age <= 5){
    console.log("Your a child your acess is free")
}
else if(age <= 10){
     console.log("Your a an adult  your must pay 10$")

}
else if(age <= 65 ){
     console.log("you are a citizen, you must pay 20$")

}
else if(age >65){
     console.log("you are a seinor you must pay 5$")

}


// const password = prompt("Please enter your new password")

// if(password.length >= 6){
//      if(password.indexOf === -1){
//           console.log("Password is vaild!")
        
//      }  else{
//                console.log("password contains a space")
//           }
// } else {
//      console.log("Password is too short!")
// }

// // AND OPERATOR
// const password = prompt("Please enter your New password")

// if(password.length >= 6 && password.indexOf('  ') === -1){
//      console.log("Vaild password")
// }else{
//      console.log("Invaild password")
// }

const aged= 9
if(aged >=0 && aged < 5 || aged >= 65){
     console.log('FREE')
} else if( aged >=5 && aged < 10){
     console.log('10$ FORM AGED VALUE')
}else if(aged >=10 && aged <=65){
     console.log('20$ FORM AGED VALUE')
}else{
     console.log('INVAILD NUMBER!')
}

const day = 4
switch(day){
     case 1:
          console.log("MONDAY")
          break;

     case 2:
          console.log("TUESDAY")
          break;

     case 3:
          console.log("WEDNESSDAY")
          break;

     case 4:
          console.log("THURSDAY")
          break;

     case 5:
          console.log("FRIDAY")
          break;

     case 6:
     case 7:
          console.log("WEEKEND!")
          break;
}

console.log("its works perfect");































