function showGrade(){
    let number = document.getElementById("score").value
if(number >= 0 && number <= 39){
    result = "F";
}else if(number >= 40 && number <= 44){
    result = "E";
}else if(number >= 45 && number <= 49){
    result = "D";
}else if(number >= 50 && number <= 59){
    result = "C";
}else if(number >= 60 && number <= 69){
    result = "B";
}else if(number >= 70 && number <= 100){
    result = "A";
}else{
    result = "INVALID";     
}

document.getElementById("result").textContent = "Your Grade is:" + result;

}