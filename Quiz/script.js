"use strict"; 


let quiz1 = [
  {
    question: "Who is the current president of Nigeria?", 
    options: ["Buhari", "Obi", "Gideon", "None"], 
    answer: "None"
  }
]
let quiz2 = [
  {
    question: "If x is 5*2 and y is 10, what is the product of x and y?", 
   options: [250, 206, 80, 36], 
    answer: 250
  }
]
let quiz3 = [
  {
    question: "If x has 5 naira and y has 3 naira, what is the product of y and x*2 ?", 
    options: [25, 26, 8, 36], 
    answer: 25
  }
]

let allQuestions = quiz1.concat(quiz2, quiz3); 

let score = 0 ; 

for(let i = 0; i < allQuestions.length; i++){

let current = allQuestions[i]; 
console.log(current.question);


let userAnswer = current.options[0]; 



if(userAnswer === current.answer){
  console.log("😀Correct Answer!");
  score++;
}else{
  console.log("😞Wrong Answer!" );
}
}
console.log("Final Score:", score);

 