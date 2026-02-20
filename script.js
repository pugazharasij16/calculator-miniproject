let input =document.querySelector("input")


function addValue(elemValue){
    input.value += elemValue
} 

function clearFuction(){
    input.value = ""
}

function DeleteValue(){
    input.value = input.value.slice(0,input.value.length-1)
}

function evaluation(){
    input.value =eval(input.value)
}

