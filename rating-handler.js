const ratingForm = document.querySelector('form')
const ratingRadios = document.querySelectorAll('input[type="radio"]')
const ratingSection = document.getElementById('rating-section')
const thankYouSection = document.getElementById('thank-you-section')
const selectedRating = document.getElementById('selected-rating')

function ratingHandler(e) {
    e.preventDefault()
    thankYouSection.classList.remove('thank-you-section-inactive')
    thankYouSection.classList.add('thank-you-section--active')

    ratingSection.classList.remove('rating-section-active')
    ratingSection.classList.add('rating-section-inactive')

    ratingRadios.forEach(radio => {
        if (radio.checked) {
            selectedRating.innerText = radio.value
        }
    })
}


ratingForm.addEventListener('submit',ratingHandler)