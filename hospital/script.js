var menu = document.querySelector('.menu');
var navLinks = document.querySelector('nav ul');

menu.addEventListener('click', function(){
    navLinks.classList.toggle('active');
})

menu.addEventListener('keypress', function(e){
    if(e.key === 'Enter'){
        navLinks.classList.toggle('active');
    }
})

const appointmentForm = document.getElementById('appointmentForm');
const successPopup = document.getElementById('successPopup');
const popupClose = document.querySelector('.popup-close');

if(appointmentForm){
    appointmentForm.addEventListener('submit', function(e){
        e.preventDefault(); // prevent actual form submission
        
        // validate all fields are filled
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const department = document.getElementById('department').value;
        const date = document.getElementById('date').value;
        
        if(name && email && phone && department && date){
            // show popup
            successPopup.classList.add('active');
            
            // reset form
            appointmentForm.reset();
        } else {
            alert('Please fill all fields');
        }
    });
}

// Close popup on button click
if(popupClose){
    popupClose.addEventListener('click', function(){
        successPopup.classList.remove('active');
    });
}

// Close popup on overlay click
if(successPopup){
    successPopup.addEventListener('click', function(e){
        if(e.target === successPopup){
            successPopup.classList.remove('active');
        }
    });
}