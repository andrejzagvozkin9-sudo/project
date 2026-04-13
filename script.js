document.addEventListener('DOMContentLoaded', function () {
    if (localStorage.getItem('user') ){

        let profileBtn  = document.getElementById('profile');
        let leaveBtn =  document.getElementById('leave');

        profileBtn.classList.add('authorise');
       
        leaveBtn.addEventListener("click", function() {
            localStorage.removeItem('user');
            profileBtn.classList.remove('authorise');   
        })
    }

function startTimer (minutes = 60   ) {
    let time =  minutes * 60;
    const timerDisplay = document.getElementById('timer');

    const interval = setInterval(() => {
        const mins = Math.floor(time / 60);
        const secs =  time % 60;

        timerDisplay.textContent = `${mins.toString().padStart(2,'0')}:${secs.toString().padStart(2, '0')}`;
        

        if (time <= 0)  {
            clearInterval(interval);
            timerDisplay.textContent  = "акция закончилась";
            document.querySelector('.sale-time').style.opacity =  '0.5';
        }
        time--;
    },  1000);
        
    
}

startTimer(60);


let products = document.querySelectorAll('.product-card');
let productsData = window.productsData;

products.forEach((product, index) => {
    product.querySelector('img').src = productsData[index].img;
    product.querySelector('h3').textContent = productsData[index].name;
    product.querySelector('p').textContent = productsData[index].price +  " Р";
    if  (!productsData[index].discount == 0) {
        product.querySelector('.discount').textContent = 
        (productsData[index].price / 100) *  (100 - productsData[index].discount)  +  " Р"
    }
});

if (document.querySelector('.slider')) {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;
    const sliderWrapper = document.querySelector('.slider');

    
    function goToSlide(index) {
        currentSlide = index;
        sliderWrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

   
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        goToSlide(currentSlide);
    }

    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        goToSlide(currentSlide);
    }
    document.querySelector('.prev').addEventListener('click', prevSlide);
    document.querySelector('.next').addEventListener('click', nextSlide);
}
})