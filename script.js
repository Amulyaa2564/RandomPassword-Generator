let inputText=document.getElementById('inputText');
let generateBtn=document.getElementById('generateBtn');

let upperCase="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lowerCase="abcdefghijklmnopqrstuvwxyz";
let numbers="0123456789";
let special="!@#$%^&*()_+`~{}:|\/=";

let all=upperCase+lowerCase+numbers+special;

let length=12;


generateBtn.onclick=function(){
    let result="";
    result+=upperCase[Math.floor(Math.random()*upperCase.length)];
    result+=lowerCase[Math.floor(Math.random()*lowerCase.length)];
    result+=numbers[Math.floor(Math.random()*numbers.length)];
    result+=special[Math.floor(Math.random()*special.length)];

    while(length>result.length){
        result+=all[Math.floor(Math.random()*all.length)];

    }
    inputText.value=result;

}

function copyPass() {
    navigator.clipboard.writeText(inputText.value)
        .then(() => {
            console.log("Copied!");
        })
        .catch(err => {
            console.log("Failed to copy:", err);
        });

    inputText.value="";
}
