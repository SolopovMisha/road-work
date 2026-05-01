const crosswalk = {
    // cвойства
    modalContainer: document.querySelector('.modal-container'),
    modal: document.querySelector('.modal'),
    submitBtn: document.querySelector('.modal_button'),
    closeBtn: document.querySelector('.close-btn'),
    goBtn: document.querySelector('.go-btn'),
    radioButtons: document.querySelectorAll('input[name="direction"]'),
    whiteStripes: document.querySelectorAll('.white'),
    blackStripes: document.querySelectorAll('.black'),
    road: document.querySelector('.road'),
    greenLight: document.getElementById('green'),
    redLight: document.getElementById('red'),
    
    // запуск
    init: function() {
        // зебра
        this.whiteStripes.forEach(stripe => {
            stripe.style.backgroundColor = 'white';
        });
        this.blackStripes.forEach(stripe => {
            stripe.style.backgroundColor = 'black';
        });
        
        // светофор
        this.greenLight.addEventListener('click', (event) => this.changeTheLight(event));
        this.redLight.addEventListener('click', (event) => this.changeTheLight(event));
        
        // модалка
        this.goBtn.addEventListener('click', () => this.checkTrafficLight());
        this.closeBtn.addEventListener('click', () => this.closeModal());
        this.submitBtn.addEventListener('click', (event) => this.submitDirection(event));
        this.modalContainer.addEventListener('click', (event) => {
            if (event.target === this.modalContainer) this.closeModal();
        });
    },
    
    // методы
    changeTheLight: function(event) {
        const clickedLight = event.target;
        
        if (clickedLight.classList.contains('active')) {
            return;
        }
        
        clickedLight.classList.add('active');
        
        if (clickedLight.previousElementSibling) {
            clickedLight.previousElementSibling.classList.remove('active');
        } else if (clickedLight.nextElementSibling) {
            clickedLight.nextElementSibling.classList.remove('active');
        }
    },
    
    addArrows: function(direction) {
        this.whiteStripes.forEach(stripe => {
            stripe.innerHTML = '';
            stripe.style.display = 'flex';
            stripe.style.justifyContent = 'center';
            stripe.style.alignItems = 'center';
        });
        
        for (let i = 0; i < this.whiteStripes.length; i++) {
            const img = document.createElement('img');
            img.src = 'arrow-up.svg';
            img.className = 'arrow';
            img.style.width = '50px';
            img.style.height = '50px';
            
            if (direction === 'down') {
                img.style.transform = 'rotate(180deg)';
            }
            
            this.whiteStripes[i].appendChild(img);
        }
    },
    
    checkTrafficLight: function() {
        const isGreenActive = this.greenLight.classList.contains('active');
        
        if (isGreenActive) {
            this.openModal();
        } else {
            let intervalCount = 0;
            const interval = setInterval(() => {
                this.road.classList.toggle('red');
                intervalCount++;
                
                if (intervalCount >= 6) {
                    clearInterval(interval);
                    this.road.classList.remove('red');
                }
            }, 300);
        }
    },
    
    openModal: function() {
        this.modalContainer.classList.add('active');
        this.modal.classList.add('active');
        this.submitBtn.disabled = false;
    },
    
    closeModal: function() {
        this.modalContainer.classList.remove('active');
        this.modal.classList.remove('active');
        this.submitBtn.disabled = true;
    },
    
    submitDirection: function(event) {
        event.preventDefault();
        
        let selectedDirection = null;
        this.radioButtons.forEach(radio => {
            if (radio.checked) {
                selectedDirection = radio.value;
            }
        });
        
        if (selectedDirection === 'up') {
            this.addArrows('up');
        } else if (selectedDirection === 'down') {
            this.addArrows('down');
        }
        
        this.closeModal();
    }
};

crosswalk.init();