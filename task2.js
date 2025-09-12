
// // let storedCountSting = localStorage.getItem(storedCount)

// // let storedCount = JSON.parse(storedCountSting)
// let count = localStorage.getItem('count') || 0
// // let countList

// const counterDisplay = document.getElementById("counter");
// const incrementBtn = document.getElementById("increment");
// const decrementBtn = document.getElementById("decrement");
// const resetBtn = document.getElementById("reset");

// counterDisplay.textContent = count;

// function updateDisplay() {
//     counterDisplay.textContent = count;
//     localStorage.setItem('count', count)
// };


// incrementBtn.addEventListener("click", () => {
//     count++;
//     updateDisplay()
// })

// decrementBtn.addEventListener("click", ()=> {
//     count--;
//     updateDisplay()
// })
// resetBtn.addEventListener("click", ()=> {
//     count = 0;
//     updateDisplay()
// })

// // let newCount = JSON.stringify(countList) 


// // localStorage.setItem('countList', newCount)


let count = localStorage.getItem('count') || 0

const counterDisplay = document.getElementById('counter');
const incrementBtn = document.getElementById('increment');
const decrementBtn = document.getElementById('decrement');
const resetBtn = document.getElementById('reset');

// console.log(counterDisplay, incrementBtn, decrementBtn, resetBtn);

function updateDisplay() {
    counterDisplay.textContent = count;
    updateDisplay();
    localStorage.setItem('count', count)
};

incrementBtn.addEventListener('click', ()=>  {
    count++;
    updateDisplay();
})
decrementBtn.addEventListener('click', ()=> {
    count--;
    updateDisplay();
})
resetBtn.addEventListener('click', ()=> {
    count = 0;
    updateDisplay();
})
