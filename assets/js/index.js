/*----------------------------------------------------------------------------------------------------------------------------*/

/* Start Scroll Effect*/

var sections = document.querySelectorAll("section");    //Select All Links   ==> Return Array
var navLinks = document.querySelectorAll(".nav-links a");   //Select All Section To Active

window.addEventListener('scroll',function(){
    ScrollSpy();
})

ScrollSpy();

function ScrollSpy() {
    var targetSection;
    for (let index = 0; index < sections.length; index++) {
        if (this.scrollY >= sections[index].offsetTop) {
            targetSection = sections[index].getAttribute('id');
        }
    }

    for (let index = 0; index < navLinks.length; index++) {
        if (navLinks[index].getAttribute('href') == `#${targetSection}`) {
            navLinks[index].classList.add('active');
        }
        else{
            navLinks[index].classList.remove('active');
        }
    }
}

/* End Scroll Effect*/

/*----------------------------------------------------------------------------------------------------------------------------*/

/*Start Theme Effect*/

if (localStorage.getItem('mode')) {
    if (localStorage.getItem('mode') == 'dark') {
        document.querySelector('html').classList.add('dark');
    } else {
        document.querySelector('html').classList.remove('dark');
    }
} else {
    localStorage.setItem('mode', 'dark');
}

document.getElementById('theme-toggle-button').addEventListener('click', function () {
    document.querySelector('html').classList.toggle('dark');

    if (localStorage.getItem('mode') == 'dark') {
        localStorage.setItem('mode', 'light');
    } else {
        localStorage.setItem('mode', 'dark');
    }
});

/*End Theme Effect*/

/*----------------------------------------------------------------------------------------------------------------------------*/


/*Start Toggle Sidebar*/

document.getElementById('settings-toggle').addEventListener('click',function(){
    document.getElementById("settings-sidebar").classList.toggle('translate-x-full');
    document.getElementById('settings-toggle').classList.toggle('show')
})


var allFontBtns = document.querySelectorAll('.myFonts button')

if (localStorage.getItem('font')) {

    let fontLocal = localStorage.getItem('font');

    document.body.classList.remove('font-alexandria');
    document.body.classList.remove('font-tajawal');
    document.body.classList.remove('font-cairo');
    
    if (fontLocal == 'alexandria') {
        document.body.classList.add('font-alexandria');
    }
    else if(fontLocal == 'cairo'){
        document.body.classList.add('font-cairo');
    }
    else if(fontLocal == 'tajawal'){
        document.body.classList.add('font-tajawal');
    }
    
    for (let i = 0; i < allFontBtns.length; i++) {
        
        if (allFontBtns[i].getAttribute('data-font') == fontLocal)  {
            allFontBtns[i].classList.add('active');
        }
        else{
            allFontBtns[i].classList.remove('active');
        }
        
    }
    
} 

for (let index = 0; index < allFontBtns.length; index++) {
    allFontBtns[index].addEventListener('click', function(){
        for (let i = 0; i < allFontBtns.length; i++) {
            allFontBtns[i].classList.remove('active');
        }
        
        allFontBtns[index].classList.add('active');
        localStorage.setItem('font', allFontBtns[index].getAttribute('data-font'));
        
        document.body.classList.remove('font-alexandria');
        document.body.classList.remove('font-tajawal');
        document.body.classList.remove('font-cairo');
        
        if (allFontBtns[index].getAttribute('data-font') == 'alexandria') {
            document.body.classList.add('font-alexandria');
        }
        else if(allFontBtns[index].getAttribute('data-font') == 'cairo'){
            document.body.classList.add('font-cairo');
        }
        else if(allFontBtns[index].getAttribute('data-font') == 'tajawal'){
            document.body.classList.add('font-tajawal');
        }
        
    })
}

let exit = document.getElementById('exit');
exit.addEventListener('click', function(){
    document.getElementById("settings-sidebar").classList.toggle('translate-x-full');
    document.getElementById('settings-toggle').classList.toggle('show')
})


/*End Toggle Sidebar*/

/*----------------------------------------------------------------------------------------------------------------------------*/

/* Start Effect Of Navs and Taps */

let allFiltersBtns = document.querySelectorAll('#portfolio-filters button');   // Return Array od buttons

for (let index = 0; index < allFiltersBtns.length; index++) {
    allFiltersBtns[index].addEventListener("click",function(){

        let allItemCards = document.querySelectorAll('.portfolio-item');
        let catItemProduct = allFiltersBtns[index].getAttribute('data-filter');

        for (let i = 0; i < allFiltersBtns.length; i++) {
            allFiltersBtns[i].classList.remove("active" ,"bg-linear-to-r" ,"from-primary", "to-secondary");
        }

        allFiltersBtns[index].classList.add("active" ,"bg-linear-to-r" ,"from-primary", "to-secondary");

        for (let i = 0; i < allItemCards.length; i++) {
            allItemCards[i].style.transition = "all 0.3s ease 0s";
            allItemCards[i].style.opacity = "0";
            allItemCards[i].style.transform = "scale(0.6)";

            setTimeout(function(){
                allItemCards[i].style.display = 'none';
            },400);

            setTimeout(function(){

                if (allItemCards[i].getAttribute('data-category') == catItemProduct || catItemProduct == "all") {
                    allItemCards[i].style.display = 'block';
                    setTimeout(function(){
                        allItemCards[i].style.transition = 'all 0.3s ease 0s';
                        allItemCards[i].style.transform = 'scale(1)';
                        allItemCards[i].style.opacity = '1';
                    },50)
                }

            },400)
        }
    })
}



/* End Effect Of Navs and Taps */

const widthCard = document.querySelector('.testimonial-card').offsetWidth;
const carousel = document.getElementById('testimonials-carousel');
const nextButton = document.getElementById('next-testimonial');
const prevButton = document.getElementById('prev-testimonial');
const allIndicators = document.querySelectorAll('.carousel-indicator');

let index = 0;

nextButton.addEventListener('click',function(){
    index++;
    if (index == 4) {
        index = 0;
    }
    carousel.style.transform = `translateX(${widthCard * index}px)`;
})
prevButton.addEventListener('click',function(){
    index--;
    if (index < 0) {
        index = 3;
    }
    carousel.style.transform = `translateX(${widthCard * index}px)`;
})

for (let i = 0; i < allIndicators.length; i++) {
    allIndicators[i].addEventListener('click', function(){
        index = i;
        carousel.style.transform = `translateX(${widthCard * index}px)`;

        for (let j = 0; j < allIndicators.length; j++) {
            allIndicators[j].classList.remove("active");
            
        }
        allIndicators[i].classList.add("active");

    });
    
    
}
let colors = document.querySelectorAll(".color");

if (localStorage.getItem('color')) {
    let colorLocal = localStorage.getItem('color');

    document.documentElement.style.removeProperty('--color-primary');
    document.documentElement.style.removeProperty('--color-secondary');
    document.documentElement.style.removeProperty('--color-accent');

    if (colorLocal == 'background: linear-gradient(135deg, rgb(99, 102, 241), rgb(139, 92, 246))') {
            document.documentElement.style.setProperty('--color-primary', '#6366f1');
            document.documentElement.style.setProperty('--color-secondary', '#8b5cf6');
            document.documentElement.style.setProperty('--color-accent', '#a855f7');
        }
        else if (colorLocal == 'background: linear-gradient(135deg, rgb(236, 72, 153), rgb(249, 115, 22))') {
            document.documentElement.style.setProperty('--color-primary', '#ec4899');
            document.documentElement.style.setProperty('--color-secondary', '#f97316');
            document.documentElement.style.setProperty('--color-accent', '#fb923c');
        }
        else if (colorLocal == 'background: linear-gradient(135deg, rgb(16, 185, 129), rgb(5, 150, 105))') {
            document.documentElement.style.setProperty('--color-primary', '#10b981');
            document.documentElement.style.setProperty('--color-secondary', '#059669');
            document.documentElement.style.setProperty('--color-accent', '#34d399');
        }
        else if (colorLocal == 'background: linear-gradient(135deg, rgb(59, 130, 246), rgb(6, 182, 212))') {
            document.documentElement.style.setProperty('--color-primary', '#3b82f6');
            document.documentElement.style.setProperty('--color-secondary', '#06b6d4');
            document.documentElement.style.setProperty('--color-accent', '#22d3ee');
        }
        else if (colorLocal == 'background: linear-gradient(135deg, rgb(239, 68, 68), rgb(244, 63, 94))') {
            document.documentElement.style.setProperty('--color-primary', '#ef4444');
            document.documentElement.style.setProperty('--color-secondary', '#f43f5e');
            document.documentElement.style.setProperty('--color-accent', '#fb7185');
        }
        else if (colorLocal == 'background: linear-gradient(135deg, rgb(245, 158, 11), rgb(234, 88, 12))') {
            document.documentElement.style.setProperty('--color-primary', '#f59e0b');
            document.documentElement.style.setProperty('--color-secondary', '#ea580c');
            document.documentElement.style.setProperty('--color-accent', '#fbbf24');
        }

    for (let i = 0; i < colors.length; i++) {
        if (colors[i].getAttribute('data-color') == colorLocal) {
            colors[i].classList.add('active');
        }
        else{
            colors[i].classList.remove('active');
        }
    }
}

for (let index = 0; index < colors.length; index++) {
    colors[index].addEventListener('click',function(){
        for (let i = 0; i < colors.length; i++) {
            colors[i].classList.remove('active');
        }

        colors[index].classList.add('active');
        localStorage.setItem('color', colors[index].getAttribute('data-color'));
        


        document.documentElement.style.removeProperty('--color-primary');
        document.documentElement.style.removeProperty('--color-secondary');
        document.documentElement.style.removeProperty('--color-accent');


        if (colors[index].getAttribute('data-color') == 'background: linear-gradient(135deg, rgb(99, 102, 241), rgb(139, 92, 246))') {
            document.documentElement.style.setProperty('--color-primary', '#6366f1');
            document.documentElement.style.setProperty('--color-secondary', '#8b5cf6');
            document.documentElement.style.setProperty('--color-accent', '#a855f7');
        }
        else if (colors[index].getAttribute('data-color') == 'background: linear-gradient(135deg, rgb(236, 72, 153), rgb(249, 115, 22))') {
            document.documentElement.style.setProperty('--color-primary', '#ec4899');
            document.documentElement.style.setProperty('--color-secondary', '#f97316');
            document.documentElement.style.setProperty('--color-accent', '#fb923c');
        }
        else if (colors[index].getAttribute('data-color') == 'background: linear-gradient(135deg, rgb(16, 185, 129), rgb(5, 150, 105))') {
            document.documentElement.style.setProperty('--color-primary', '#10b981');
            document.documentElement.style.setProperty('--color-secondary', '#059669');
            document.documentElement.style.setProperty('--color-accent', '#34d399');
        }
        else if (colors[index].getAttribute('data-color') == 'background: linear-gradient(135deg, rgb(59, 130, 246), rgb(6, 182, 212))') {
            document.documentElement.style.setProperty('--color-primary', '#3b82f6');
            document.documentElement.style.setProperty('--color-secondary', '#06b6d4');
            document.documentElement.style.setProperty('--color-accent', '#22d3ee');
        }
        else if (colors[index].getAttribute('data-color') == 'background: linear-gradient(135deg, rgb(239, 68, 68), rgb(244, 63, 94))') {
            document.documentElement.style.setProperty('--color-primary', '#ef4444');
            document.documentElement.style.setProperty('--color-secondary', '#f43f5e');
            document.documentElement.style.setProperty('--color-accent', '#fb7185');
        }
        else if (colors[index].getAttribute('data-color') == 'background: linear-gradient(135deg, rgb(245, 158, 11), rgb(234, 88, 12))') {
            document.documentElement.style.setProperty('--color-primary', '#f59e0b');
            document.documentElement.style.setProperty('--color-secondary', '#ea580c');
            document.documentElement.style.setProperty('--color-accent', '#fbbf24');
        }
    })
    
}


let resetSitting = document.getElementById('reset-settings');

resetSitting.addEventListener('click',function(){
    document.documentElement.style.setProperty('--color-primary', '#6366f1');
    document.documentElement.style.setProperty('--color-secondary', '#8b5cf6');
    document.documentElement.style.setProperty('--color-accent', '#a855f7');
    document.body.classList.remove('font-alexandria');
    document.body.classList.add('font-tajawal');
    document.body.classList.remove('font-cairo');

    let defaultFont = document.getElementById('tajawal');
    defaultFont.classList.add('active');
    
    document.getElementById('Alexandria').classList.remove('active')
    document.getElementById('Cairo').classList.remove('active')
    document.getElementById("settings-sidebar").classList.toggle('translate-x-full');
    document.getElementById('settings-toggle').classList.toggle('show')

    for (let i = 0; i < colors.length; i++) {
        colors[i].classList.remove('active');
    }
    document.getElementById('color-active').classList.add('active')
})



const customSelects = document.querySelectorAll('.custom-select-wrapper');

customSelects.forEach(wrapper => {
    const select = wrapper.querySelector('.custom-select');
    const optionsContainer = wrapper.querySelector('.custom-options');
    const selectedText = wrapper.querySelector('.selected-text');
    const options = optionsContainer.querySelectorAll('.custom-option');

    select.addEventListener('click', () => {
        optionsContainer.classList.toggle('hidden');
        select.setAttribute('aria-expanded', optionsContainer.classList.contains('hidden') ? 'false' : 'true');
        
        select.querySelector('i').classList.toggle('rotate-180');
    });

    options.forEach(option => {
        option.addEventListener('click', () => {
        selectedText.textContent = option.dataset.value;
        select.dataset.value = option.dataset.value; 
        optionsContainer.classList.add('hidden');
        select.setAttribute('aria-expanded', 'false');
        select.querySelector('i').classList.remove('rotate-180');
        localStorage.setItem(select.dataset.name, option.dataset.value);
        });
    });


    document.addEventListener('click', (e) => {
        if (!wrapper.contains(e.target)) {
        optionsContainer.classList.add('hidden');
        select.setAttribute('aria-expanded', 'false');
        select.querySelector('i').classList.remove('rotate-180');
        }
    });
});

