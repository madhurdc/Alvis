const sidebarCloseBtn = document.querySelector(".sidebar-close");
const sidebarOpenBtn = document.querySelector(".sidebar-btn");
const sidebar = document.querySelector(".sidebar");
const overlay = document.getElementById("overlay");
const slider = document.getElementById("slider");
const sliderVal = document.getElementById("slider-value");
const container = document.getElementById("container");
const newArrayBtn = document.getElementById("new-array");
const warning = document.getElementById("warning");
const play = document.getElementById("play");
const pause = document.getElementById("pause");
let i = 0, j = 0;
let isPaused = false;
let isStopped = false;
let playing = false;


let flag = true;

let divArr = [];
function sidebarOpen()
{
    sidebar.style.display = "block";
    overlay.style.opacity = "1";
    overlay.style.visibility = "visible";
}

function sidebarClose()
{
    sidebar.style.display = "none";
    overlay.style.opacity = "0";
    overlay.style.visibility = "hidden";
}

function updateSliderColor() {
  const value = (slider.value - slider.min) / (slider.max - slider.min) * 100;
  slider.style.background = `linear-gradient(to right,hsl(275, 77%, 67%) ${value}%, hsl(223, 48%, 20%)${value}%)`;
}

function updateSliderValue()
{
    sliderVal.value = slider.value;
}

function updateSliderInput()
{
    let val = parseInt(sliderVal.value);
    if(val < slider.min || val > slider.max)
        warning.style.display = "block";
    else
        warning.style.display = "none";
    if(val > slider.max)
        val = slider.max;

    slider.value = val;
    sliderVal.value = val;
    updateSliderColor();
}

function generateArray()
{
    container.innerHTML = "";
    divArr = [];
    for(let i = 0; i < slider.value; ++i)
    {
        const newDiv = document.createElement("div");
        newDiv.classList.add("dynamic-Div");
        newDiv.textContent = Math.floor(Math.random() * 101);

        container.appendChild(newDiv);

        divArr.push(newDiv);
    }
}

async function playArr()
{
    let n = divArr.length;
    newArrayBtn.addEventListener("click", function() { flag = false});
    pause.addEventListener("click", function() {flag = false});
    if(n < 5 || n > 1200) return;
    for(; i < n; ++i)
    {
        for(; j < n - i - 1; ++j)
        {
            if(isStopped)
            {
                resetState();
                return;
            }

            while(isPaused)
            {
                await new Promise(resolve => setTimeout(resolve,100));
                if(isStopped) {resetState(); return;}
            }
            divArr[j].style.background = "red";
            divArr[j+1].style.background = "red";
            await new Promise(resolve => setTimeout(resolve, 700)); // delay
            let val1 = +(divArr[j].textContent);
            let val2 = +(divArr[j + 1].textContent);
            if (val1 > val2) {
                divArr[j].style.background = "cyan";
            divArr[j+1].style.background = "cyan";
            await new Promise(resolve => setTimeout(resolve, 700)); // delay
                // Swap in array
                let temp = divArr[j];
                divArr[j] = divArr[j + 1];
                divArr[j + 1] = temp;

                // Swap in DOM
                container.insertBefore(divArr[j], divArr[j + 1]);
            }
            divArr[j].style.background = "hsl(275, 77%, 67%)";
            divArr[j+1].style.background = "hsl(275, 77%, 67%)";
        }
        divArr[n - i - 1].style.background = "lightgreen";
        j = 0;
    }
    resetState();
}
function pauseArr() {
    isPaused = true;
}
function resumeArr() {
    isPaused = false;
}
function stopArr() {
    isStopped = true;
}
function resetState() {
    i = 0;
    j = 0;
    isPaused = false;
    isStopped = false;
    playing = false;
}
document.getElementById("pause").addEventListener("click", pauseArr);
document.getElementById("resume").addEventListener("click", resumeArr);
document.getElementById("new-array").addEventListener("click", stopArr);


slider.addEventListener("input", updateSliderColor);
slider.addEventListener("input", updateSliderValue);
sliderVal.addEventListener("input", updateSliderInput);
sidebarOpenBtn.addEventListener("click", sidebarOpen);
sidebarCloseBtn.addEventListener("click", sidebarClose);
overlay.addEventListener("click", sidebarClose);
newArrayBtn.addEventListener("click", generateArray);
play.addEventListener("click", playArr);
 //onload
updateSliderColor();
updateSliderValue();
updateSliderInput();
generateArray();
