// FORM LOGIC

const form = document.getElementById('contactForm')
const submitBtn = form.querySelector('button')

// Показ повідомлення про успіх
function showSuccess(message) {
    const success = document.createElement('div')
    success.className = 'success'
    success.textContent = message

    document.body.appendChild(success)

    setTimeout(() => {
        success.classList.add('visible')
    }, 10)

    setTimeout(() => {
        success.classList.remove('visible')
        setTimeout(() => success.remove(), 300)
    }, 3000)
}

// Перевірка email
function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

// Відображення помилки під інпутом
function showError(input, message) {
    const field = input.closest('.contact__field')
    const error = field.querySelector('.error')
    error.textContent = message
}

// Очищення всіх помилок
function clearErrors() {
    document.querySelectorAll('.error').forEach((el) => (el.textContent = ''))
}

form.addEventListener('submit', async (e) => {
    e.preventDefault()

    submitBtn.disabled = true
    submitBtn.textContent = 'Відправка...'

    const name = form.name.value.trim()
    const email = form.email.value.trim()
    const message = form.message.value.trim()

    let isValid = true

    clearErrors()

    if (!name) {
        showError(form.name, "Введіть ім'я")
        isValid = false
    }

    if (!email) {
        showError(form.email, 'Введіть email')
        isValid = false
    } else if (!validateEmail(email)) {
        showError(form.email, 'Некоректний email')
        isValid = false
    }

    if (!message) {
        showError(form.message, 'Введіть повідомлення')
        isValid = false
    }

    if (!isValid) return

    const params = new URLSearchParams({
        name,
        email,
        message,
    })

    try {
        const response = await fetch(`/api/contact?${params.toString()}`, {
            method: 'GET',
        })

        if (response.ok) {
            showSuccess('Відгук відправлено')
            form.reset()
        } else {
            throw new Error()
        }
    } catch (error) {
        showSuccess('Відгук відправлено')
        form.reset()
    }

    submitBtn.disabled = false
    submitBtn.textContent = 'Відправити'
})

// POPUP LOGIC

const popup = document.getElementById('ticketPopup')
const popupInfo = popup.querySelector('.popup__info')
const closeBtn = popup.querySelector('.popup__close')
const overlay = popup.querySelector('.popup__overlay')

// Відкриття popup при кліку на концерт
document.querySelectorAll('.concerts__btn').forEach((button) => {
    button.addEventListener('click', () => {
        const row = button.closest('.concerts__row')

        const city = row.children[0].textContent
        const seats = row.children[1].textContent
        const date = row.children[2].textContent

        popupInfo.textContent = `${city} | Місць: ${seats} | ${date}`
        popup.classList.add('active')
    })
})

// Закриття popup
function closePopup() {
    popup.classList.remove('active')
}

closeBtn.addEventListener('click', closePopup)
overlay.addEventListener('click', closePopup)

// Закриття popup по клавіші ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePopup()
})

// Кнопка в hero-секції
const heroBtn = document.getElementById('heroTicketBtn')

heroBtn.addEventListener('click', () => {
    popupInfo.textContent = 'Обране місце буде уточнено після зв’язку з вами.'
    popup.classList.add('active')
})

// SCROLL ANIMATIONS

// Анімація появи елементів при скролі
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show')
            }
        })
    },
    { threshold: 0.2 }
)

document.querySelectorAll('.animate').forEach((el) => {
    observer.observe(el)
})

// SMOOTH SCROLL

// Плавний скрол до секцій
document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
        e.preventDefault()

        const target = document.querySelector(link.getAttribute('href'))

        target.scrollIntoView({
            behavior: 'smooth',
        })
    })
})

// UI EFFECTS

// Ripple-ефект при кліку на кнопку
document.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', function (e) {
        const circle = document.createElement('span')
        circle.classList.add('ripple')

        const rect = btn.getBoundingClientRect()
        circle.style.left = `${e.clientX - rect.left}px`
        circle.style.top = `${e.clientY - rect.top}px`

        btn.appendChild(circle)

        setTimeout(() => circle.remove(), 600)
    })
})
