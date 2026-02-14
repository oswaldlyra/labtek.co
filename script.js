let x = document.getElementById('menu');
let menuBtn = document.querySelector('.menuBtn');

let closeBtn = document.querySelector('.closeBtn');

function openMenu(){
	x.style.display = 'block';
	menuBtn.style.display='none';
	closeBtn.style.display='block';
}


function closeMenu(){
	x.style.display = 'none';
	menuBtn.style.display='block';
	closeBtn.style.display='none';
}




let nums = document.querySelectorAll(".num");
let container = document.querySelector(".container");

let test = false; // when the function doesn't start

window.onscroll = () => {
    if (window.screenY = container.offsetTop) {
        if (!test) {
            nums.forEach((e) => {
                let start = 0;
                let end = e.dataset.num;
                
                let count = setInterval(() => {
                    start++;
                    e.textContent = start;
                    if (start == end) {
                        clearInterval(count);
                    }
                }, 2000 / end)
            })
        }
        test = true;
    }
}