const upperSet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const lowerSet = "abcdefghijklmnopqrstuvwxyz"
const numberSet = "1234567890"
const symbolSet = "~!@#$%^&*()_+/"

//selectors
const passBox = document.getElementById("pass-box")
const totalChar = document.getElementById("total-char")
const upperInput = document.getElementById("upper-case")
const lowerInput = document.getElementById("lower-case")
const numberInput = document.getElementById("numbers")
const symbolInput = document.getElementById("symbols")


const getRandomData = (dataSet) => {
    return dataSet[Math.floor(Math.random() * dataSet.length)]
}

const generatePassword = (passsword = "") => {
    if(upperInput.checked){
        passsword += getRandomData(upperSet)
    }
    if(lowerInput.checked){
        passsword += getRandomData(lowerSet)
    }
    if(numberInput.checked){
        passsword += getRandomData(numberSet)
    }
    if(symbolInput.checked){
        passsword += getRandomData(symbolSet)
    }
    if(passsword.length < totalChar.value){
        return generatePassword(passsword)
    }
    passBox.innerText = truncateString(passsword,totalChar.value);
}

function truncateString(str,num){
    if(str.length > num){
        let subStr = str.substring(0, num);
        return subStr;
    }
    else{
        return str;
    }
}

generatePassword();

document.getElementById("btn").addEventListener(
    "click",
    function(){
        generatePassword();
    }
)