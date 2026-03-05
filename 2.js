

const counterElement = document.getElementById("counter")
const increaseBtn = document.getElementById("increaseBtn")
const decreaseBtn = document.getElementById("decreaseBtn")

let count = localStorage.getItem("count")? parseInt(localStorage.getItem("count")): 0;

function upadeCounter() {
    counterElement.textContent = count;
    localStorage.setItem("count", count);
}


increaseBtn.addEventListener("click", () => {
    if(count < 20){
        count++;
        count +=0;
        upadeCounter();
    }else{
        alert("Максимальное число людей : 20")
    }
});

decreaseBtn.addEventListener("click", () => {
    if (count > 0){
    count--;
    count -=0;
    upadeCounter();
    }else{
        alert("Как ты можешь позвать меньше 0 людей :)")
    }
}); 
upadeCounter()