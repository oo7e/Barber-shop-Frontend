let pricingContainer = document.querySelector(".pricing .container")
let bookingSelectServicesContainer = document.querySelector(".booking__select--services")
let bookingSelectBarberContainer = document.querySelector(".booking__select--barber")
// pricingContainer.innerHTML = ``

// rendering pricing cards in HTML

let pricingCard = services.map( services => {
    return `
    <div class="pricing__card">
                    <h2 class="pricing__title">${services.name}</h2>
                    <span class="pricing__description">${services.description}</span>

                    <div class="pricing__price__box">
                        <span class="pricing__price">
                            <span class="pricing__price__number">${formatPrice(services.price)}</span>
                            <span>UZS</span>
                        </span>
                    </div>
                    <span class="pricing__price__description">${services.time} daqiqa</span>

                    <a href="#booking" class="btn btn-full">Buyurtma</a>
                </div>
    `
} )

pricingContainer.innerHTML = pricingCard.join("")

// rendering options inside select in the booking form

let bookingServicesOption = services.map( services => {
    return `
    <option value="${services.name}__${services.id}" class="booking__option">${services.name}</option>
    `
} )

bookingSelectServicesContainer.innerHTML = bookingServicesOption.join("")

let bookingBarberOption = staff.map( employee => {
    return `
    <option value="${employee.name.toLowerCase()}__${employee.id}" class="booking__option">${employee.name}</option>
    `
} )

bookingSelectBarberContainer.innerHTML = bookingBarberOption.join("")