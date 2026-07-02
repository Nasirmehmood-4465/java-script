 
 
 let amount = Number(prompt("Enter item price"));

if(amount >= 0 && amount <= 9999){
    alert(` Ap k leye 10% discount : ${amount*10/100}`);
    let total = amount - amount*10/100;
    alert(`total payment :  ${total}`);
}
else if (amount >= 10000 && amount <=19999){
    alert(`Ap k leye 20% discount :  ${amount*20/100}`);
    let total = amount - amount*20/100;
    alert(`total payment  :   ${total}`);}

else if (amount >= 20000 && amount <=30000){
    alert(`Ap k leye 30% discount :  ${amount*30/100}`);
    let total =amount - amount*30/100;
    alert(`total payment :  ${total}`);}

