const counter = document.querySelector("#counter")
const inc = document.querySelector("#inc")
const dec = document.querySelector("#dec")
const reset = document.querySelector("#reset")

let currentValue = 0


inc.addEventListener("click", ()=>{
    currentValue ++
    counter.innerHTML = currentValue
    if(currentValue === 10){
        
        counter.style.color = "red"
        counter.innerHTML = `👌 <br> ${currentValue}`
        
         
    } else if(currentValue === 20){
        counter.style.color = "red"
        counter.innerHTML = `👍 <br> ${currentValue}`

    }else if(currentValue === 30){
        counter.style.color = "red"
        counter.innerHTML = `🤷‍♀️ <br> ${currentValue}`

    }else if(currentValue === 40){
        counter.style.color = "red"
        counter.innerHTML = `🙌 <br> ${currentValue}`

    }else if(currentValue === 100){
        counter.style.color = "red"
        counter.innerHTML = `👏 <br> ${currentValue}`

    }
    else{
        counter.style.color ="white"
    }
})

dec.addEventListener("click", ()=>{
    currentValue --
    counter.innerHTML = currentValue
    if(currentValue <= 0){
        currentValue ++
    }
       if(currentValue ==10){
        
        counter.style.color = "red"
        counter.innerHTML = `👌 <br> ${currentValue}`
         
    }else if(currentValue === 20){
        counter.style.color = "red"
        counter.innerHTML = `👍 <br> ${currentValue}`

    }else if(currentValue === 30){
        counter.style.color = "red"
        counter.innerHTML = `🤷‍♀️ <br> ${currentValue}`

    }else if(currentValue === 40){
        counter.style.color = "red"
        counter.innerHTML = `🙌 <br> ${currentValue}`

    }else if(currentValue === 100){
        counter.style.color = "red"
        counter.innerHTML = `👏 <br> ${currentValue}`
    }
     else{
        counter.style.color ="white"
    }
})



reset.addEventListener("click", ()=>{
    currentValue =0
    counter.innerHTML =currentValue

})