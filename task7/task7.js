
let english = Number(prompt("Enter your english number"));
let physics = Number(prompt("Enter your physics number"));
let math =  Number(prompt("Enter your math number"));

let total = english + physics + math;

let percentage = (total/300)*100;

let result = (engish >= 40 && math >= 40 && physics >=40)? "pass":"fail";

let grade;
if(percentage >= 90){
    grade = "A+"
}else if(percentage >= 80){
    grade = "A"
}
else if(percentage >= 70){
    grade = "B"
}
else if(percentage >= 60){
    grade = "C"
}
else if(percentage >= 50){
    grade = "D"
}else{
    grade = "F"
}

alert(`Total marks: ${total}/300
     percentage : ${percentage.toFixed(2)}%
     grade:${grade}
      result:${result}  `);







    