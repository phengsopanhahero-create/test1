// //Variable and data type

// let message = "My name is panha";//string

// let number = 10000; // number 
// //boolean true or false
// let isTrue = true 

// let name = null; //nothing

// let sum;//undifind

// console.log(typeof number);

// let number = 1000;
// //if u use const it cannot change the value but we use let can change
// number = 900;

// console.log(number);

// let oddNum = 1;

// let isTrue = true;

// console,log(isTrue);
// let number = 2;

// number = number* 3;
// console.log(number);

// let number = 4;
// number += 3;
// console.log(number);

// let message = "Hello";
// let name = "Sopanha";
// console.log(message+" "+ name);

////count the letter
// let message = "Sopanha";
// console.log(message.length);

//Array in javascript

// let listOfNumber = [1,2,3,4,5];
// let listOfName = ["sopanha","bormey"];

// console.log(listOfName[1]);

// listOfName[2]= "update";
// console.log(listOfName[0],listOfName);

// console.log(listOfName.length); 
// listOfName.push("New Name");

// console.log(listOfName);

// let listOfNumber = [1,2,3,4];

// if(listOfNumber.length == 5){
//     console.log("okay");
// }
// else if(listOfNumber.length == 4 ){
//     console.log("okay");
// }
// else{
//     console.log("not okay");
// }

// if (listOfNumber[0] == 4) {
//     console.log("okay");
// }
// else if(listOfNumber[0] == 1){
//     console.log("okay");
// }
// else{
//     console.log("Not okay");
// }

// if (18 == "18"){
//     console.log("okay");
// }
// console.log(18 == "18");
// console.log(18 >= "20");

//while
// let i=0;
// while(i<5){
//     console.log(i);
//     i++;
// }

//do while

// let number = 0;
// do{
//     console.log(number);
//     number++;
// }while(number<7);
// console.log("end of loop");

//for

// for(let i=0;i < 5 ; i++){
//     console.log(i);
// }
// for(let i=0; i<5;i++){
//     for(let j = 0 ; j <3 ;j++){
//         console.log(j);
//         break;
//     }
//     console.log("end of loop j",i);
//     break;
// }

// let listOfNumber= [1,2,3,4];
// let sum =0;
// for(let i=0;i <listOfNumber.length;i++ ){
//     sum += listOfNumber[i];
// }
// console.log(sum==10);

//funtion

// function sayHello(name,age,x,y){
//     console.log("Hello world"+name+age+x+y);
// }

// sayHello(" panha",18,90,8);
// let number = [1,2,3,4,5];
// function sayHello(number){
//     let sum=0;
//     for(let i=0;i <number.length;i++ ){
//     sum += number[i];
// } 
// return sum;
    

// }
// console.log(sayHello(number));

// console.log("learn sbout Promises");

// const fetchData = () =>{
//     return new Promise((resolve,reject) => {

//         let isfail = false;
//         setTimeout(() =>{
//             if(isfail){
//                 reject("Error");
//             }else{
//                 resolve("data");
//             }
//         },2000);
//     });
// };
// fetchData()
//     .then((data)=> console.log(data))
//     .catch((error) => console.log(error));

//API is the delivery from code to data/sever
//API created by JS/Note JS, Python/slask...more
// const card = document.getElementById("card")
// const text = document.getElementById("text")
// const error = document.getElementById("error")
// // card.addEventListener("click",() => {
// //     alert("I love Bormey");
// // }
// // );
// card.addEventListener("click",() => {
//     fetch("https://api.adviceslip.com/advice")
//     .then(res => res.json())
//     .then(advice => {
//         text.innerText = advice.slip.advice;
//     })
//     .catch((err) =>{
//         error.innerText = err;
//     })
// }
// );


// console.log('Hello');

//get element by id

// const heading1 =document.getElementById("heading1");
// const heading2 =document.getElementById("heading2");
// console.log(heading1.innerText);
// console.log(heading2.innerText);

const allHeading = document.getElementsByClassName
("ily");
for(let i =0; i<allHeading ; i++){

    console.log(allHeading[i].innerText);
}



