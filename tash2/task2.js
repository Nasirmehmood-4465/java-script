
let balance = prompt( "balance" ) 
let amount = prompt("enter amout you want to withdraw")

if (amount % 500!= 0){
    alert(" you want to do multiple of the 500")
}else if(balance -amount<1000){
    alert("remain must 1000")
}
else{
    alert("withdraw suceesful")
}