const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const themeToggle = document.querySelector('.theme-toggle');
const reviewsList = document.querySelector('#reviews-list');
const bookingForm = document.querySelector('#booking-form');
const serviceTypeSelect = document.querySelector('#service-type');
const destinationField = document.querySelector('#destination-field');
const airportField = document.querySelector('#airport-field');
const addressField = document.querySelector('#address-field');
const flightDestination = document.querySelector('#flight-destination');
const pickupAirport = document.querySelector('#pickup-airport');
const pickupAddress = document.querySelector('#pickup-address');
const adultsInput = document.querySelector('#adults');
const childrenInput = document.querySelector('#children');
const checkedLuggage = document.querySelector('#checked-luggage');
const checkedLuggageField = checkedLuggage?.closest('label') ?? null;
const oversizedItemsInput = document.querySelector('#oversized-items');
const excessBagsInput = document.querySelector('#excess-bags');
const parkingDaysInput = document.querySelector('#parking-days');
const lockerDaysInput = document.querySelector('#locker-days');
const showersInput = document.querySelector('#showers');
const travelDate = document.querySelector('#travel-date');
const bookingMessage = document.querySelector('#booking-message');

const fareAdultsEl = document.querySelector('#fare-adults');
const fareChildrenEl = document.querySelector('#fare-children');
const fareCheckedLuggageEl = document.querySelector('#fare-checked-luggage');
const fareAdditionalLuggageEl = document.querySelector('#fare-additional-luggage');
const fareAddonsEl = document.querySelector('#fare-addons');
const fareTotalEl = document.querySelector('#fare-total');
const fareRouteNoteEl = document.querySelector('#fare-route-note');
const root = document.documentElement;

const THEME_KEY = 'ee-theme';
const CURRENCY = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

const CHARTER_PRICES = {
    central: { label: 'Central District', adult: 280, child: 150 },
    hotel: { label: 'Hotel Zone', adult: 120, child: 85 },
    business: { label: 'Business District', adult: 390, child: 190 },
    suburbs: { label: 'Suburban Area', adult: 145, child: 60 }
};

const BUS_PRICES = {
    ATL: { label: 'ATL', adult: 80, child: 50 },
    LAX: { label: 'LAX', adult: 80, child: 50 },
    ORD: { label: 'ORD', adult: 75, child: 45 },
    JFK: { label: 'JFK', adult: 100, child: 60 }
};

const CHECKED_LUGGAGE_PRICES = {
    0: 0,
    1: 50,
    2: 90
};

const EXTRA_PRICES = {
    oversizedItem: 12,
    excessBag: 8,
    parkingDay: 99,
    lockerDay: 30,
    shower: 10
};

const getPreferredTheme = () => {
    const storedTheme = window.localStorage.getItem(THEME_KEY);
    if (storedTheme) {
        return storedTheme;
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);

    if (!themeToggle) {
        return;
    }

    const icon = themeToggle.querySelector('i');
    const isDark = theme === 'dark';

    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');

    if (icon) {
        icon.className = isDark ? 'fa-regular fa-sun' : 'fa-regular fa-moon';
    }
};

applyTheme(getPreferredTheme());

if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
        const isOpen = siteNav.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    siteNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            siteNav.classList.remove('is-open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        window.localStorage.setItem(THEME_KEY, nextTheme);
        applyTheme(nextTheme);
    });
}

const toggleBookingFields = () => {
    const serviceType = serviceTypeSelect?.value;
    const isCharter = serviceType === 'charter';
    const isBus = serviceType === 'bus';

    if (destinationField) {
        destinationField.hidden = !isCharter;
    }
    if (airportField) {
        airportField.hidden = !isBus;
    }
    if (addressField) {
        addressField.hidden = !isBus;
    }
    if (checkedLuggageField) {
        checkedLuggageField.hidden = !isCharter;
    }

    if (flightDestination) {
        flightDestination.required = isCharter;
        if (!isCharter) {
            flightDestination.value = '';
        }
    }
    if (pickupAirport) {
        pickupAirport.required = isBus;
        if (!isBus) {
            pickupAirport.value = '';
        }
    }
    if (pickupAddress) {
        pickupAddress.required = isBus;
        if (!isBus) {
            pickupAddress.value = '';
        }
    }
    if (checkedLuggage) {
        checkedLuggage.required = isCharter;
        if (!isCharter) {
            checkedLuggage.value = '0';
        }
    }
};

const calculateBookingFare = () => {
    const serviceType = serviceTypeSelect?.value || '';
    const adults = Math.max(1, Number(adultsInput?.value) || 1);
    const children = Math.max(0, Number(childrenInput?.value) || 0);
    const oversizedItems = Math.max(0, Number(oversizedItemsInput?.value) || 0);
    const excessBags = Math.max(0, Number(excessBagsInput?.value) || 0);
    const parkingDays = Math.max(0, Number(parkingDaysInput?.value) || 0);
    const lockerDays = Math.max(0, Number(lockerDaysInput?.value) || 0);
    const showers = Math.max(0, Number(showersInput?.value) || 0);

    const routePricing = serviceType === 'charter'
        ? CHARTER_PRICES[flightDestination?.value]
        : BUS_PRICES[pickupAirport?.value];

    const adultFare = adults * (routePricing?.adult ?? 0);
    const childFare = children * (routePricing?.child ?? 0);
    const checkedLuggageFare = serviceType === 'charter'
        ? CHECKED_LUGGAGE_PRICES[Number(checkedLuggage?.value) || 0] ?? 0
        : 0;
    const additionalLuggageFare =
        oversizedItems * EXTRA_PRICES.oversizedItem + excessBags * EXTRA_PRICES.excessBag;
    const addOnsFare =
        parkingDays * EXTRA_PRICES.parkingDay + lockerDays * EXTRA_PRICES.lockerDay + showers * EXTRA_PRICES.shower;
    const total = adultFare + childFare + checkedLuggageFare + additionalLuggageFare + addOnsFare;

    let routeNote = 'Select a service to see your route-based estimate.';
    if (serviceType === 'charter' && routePricing) {
        routeNote = `${routePricing.label} charter pricing selected.`;
    } else if (serviceType === 'bus' && routePricing) {
        routeNote = `Bus transfer pricing to ${routePricing.label} from your pickup address.`;
    }

    return {
        serviceType,
        adultFare,
        childFare,
        checkedLuggageFare,
        additionalLuggageFare,
        addOnsFare,
        total,
        routeNote,
        routeLabel: routePricing?.label ?? ''
    };
};

const updateFareSummary = () => {
    const fare = calculateBookingFare();

    if (fareAdultsEl) {
        fareAdultsEl.textContent = CURRENCY.format(fare.adultFare);
    }
    if (fareChildrenEl) {
        fareChildrenEl.textContent = CURRENCY.format(fare.childFare);
    }
    if (fareCheckedLuggageEl) {
        fareCheckedLuggageEl.textContent = CURRENCY.format(fare.checkedLuggageFare);
    }
    if (fareAdditionalLuggageEl) {
        fareAdditionalLuggageEl.textContent = CURRENCY.format(fare.additionalLuggageFare);
    }
    if (fareAddonsEl) {
        fareAddonsEl.textContent = CURRENCY.format(fare.addOnsFare);
    }
    if (fareTotalEl) {
        fareTotalEl.textContent = CURRENCY.format(fare.total);
    }
    if (fareRouteNoteEl) {
        fareRouteNoteEl.textContent = fare.routeNote;
    }
};

const setMessage = (text, type = '') => {
    if (!bookingMessage) {
        return;
    }

    bookingMessage.textContent = text;
    bookingMessage.classList.remove('is-success', 'is-error');

    if (type) {
        bookingMessage.classList.add(type);
    }
};

if (travelDate) {
    travelDate.min = new Date().toISOString().split('T')[0];
}

if (bookingForm) {
    toggleBookingFields();

    [
        serviceTypeSelect,
        flightDestination,
        pickupAirport,
        pickupAddress,
        adultsInput,
        childrenInput,
        checkedLuggage,
        oversizedItemsInput,
        excessBagsInput,
        parkingDaysInput,
        lockerDaysInput,
        showersInput
    ].forEach((field) => {
        if (field) {
            field.addEventListener('change', () => {
                if (field === serviceTypeSelect) {
                    toggleBookingFields();
                }
                updateFareSummary();
            });
            field.addEventListener('input', updateFareSummary);
        }
    });

    bookingForm.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!bookingForm.checkValidity()) {
            setMessage('Please complete all required booking fields.', 'is-error');
            bookingForm.reportValidity();
            return;
        }

        const selectedDate = new Date(`${travelDate?.value}T00:00:00`);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (travelDate?.value && selectedDate < today) {
            setMessage('Please select a valid travel date.', 'is-error');
            return;
        }

        const estimate = calculateBookingFare();
        if (!estimate.routeLabel) {
            setMessage('Please choose a valid destination or airport for this service.', 'is-error');
            return;
        }

        const reference = `EE-${Date.now().toString().slice(-6)}`;
        const serviceLabel = estimate.serviceType === 'charter' ? 'Charter flight' : 'Bus transfer';

        setMessage(
            `${serviceLabel} request sent. Reference ${reference}. Route ${estimate.routeLabel}. Estimated total ${CURRENCY.format(estimate.total)}.`,
            'is-success'
        );
    });

    updateFareSummary();
}

const reviews = [
    {
        name: 'Maya Carter',
        route: 'ATL → Downtown Hotel District',
        rating: 5,
        quote: 'Perfect timing and spotless vehicle. Booking took less than two minutes.'
    },
    {
        name: 'James Holloway',
        route: 'LAX → Santa Monica',
        rating: 5,
        quote: 'Very professional driver, smooth ride, and clear upfront price as promised.'
    },
    {
        name: 'Olivia Tran',
        route: 'ORD → Chicago Loop',
        rating: 4,
        quote: 'Great value and excellent communication before pickup. Highly recommended.'
    },
    {
        name: 'Daniel Brooks',
        route: 'JFK → Midtown Manhattan',
        rating: 5,
        quote: 'Late-night arrival was stress-free. Driver was waiting exactly on schedule.'
    },
    {
        name: 'Sophia Rivera',
        route: 'LAX → Burbank',
        rating: 5,
        quote: 'Fast online reservation and a comfortable shuttle. I will use it again.'
    },
    {
        name: 'Ethan Clarke',
        route: 'ORD → Naperville',
        rating: 4,
        quote: 'Reliable service, safe driving, and very fair pricing for family travel.'
    }
];

if (reviewsList) {
    const stars = (rating) => {
        const full = '<i class="fa-solid fa-star" aria-hidden="true"></i>';
        const empty = '<i class="fa-regular fa-star" aria-hidden="true"></i>';
        return full.repeat(rating) + empty.repeat(Math.max(0, 5 - rating));
    };

    reviewsList.innerHTML = reviews
        .map(
            (review) => `
            <article class="review-card reveal">
                <div class="review-rating" aria-label="${review.rating} out of 5 stars">${stars(review.rating)}</div>
                <p class="review-quote">“${review.quote}”</p>
                <p class="review-author">${review.name}<span class="review-route">${review.route}</span></p>
            </article>
        `
        )
        .join('');
}

const revealElements = document.querySelectorAll(
    '.booking-card, .feature-card, .map-card, .value-card, .about-card, .team-card, .fleet-list li, .about-media img, .service-media img, .service-points li, .pricing-highlight-card, .pricing-table-card, .baggage-card, .extra-card, .pricing-media img, .quick-info-grid article, .review-card, .section-title, .section-subtitle'
);

revealElements.forEach((element) => element.classList.add('reveal'));

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
        (entries, currentObserver) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add('in-view');
                currentObserver.unobserve(entry.target);
            });
        },
        {
            threshold: 0.12,
            rootMargin: '0px 0px -30px 0px'
        }
    );

    revealElements.forEach((element) => observer.observe(element));
} else {
    revealElements.forEach((element) => element.classList.add('in-view'));
}
