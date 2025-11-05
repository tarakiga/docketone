// ===== PREMIUM WEBSITE FUNCTIONALITY =====

// DOM Elements
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');
const categoriesDropdown = document.getElementById('categoriesDropdown');
const newsletterForm = document.getElementById('newsletterForm');

// Converter elements
const converterType = document.getElementById('converterType');
const converterInput = document.getElementById('converterInput');
const unitsGrid = document.getElementById('unitsGrid');
const conversionInfo = document.getElementById('conversionInfo');

// Currency elements
const currencyInterface = document.getElementById('currencyInterface');
const currencyAmount = document.getElementById('currencyAmount');
const fromCurrency = document.getElementById('fromCurrency');
const toCurrency = document.getElementById('toCurrency');
const currencySwapBtn = document.getElementById('currencySwapBtn');
const currencyResult = document.getElementById('currencyResult');
const currencyResultCode = document.getElementById('currencyResultCode');
const exchangeRateDisplay = document.getElementById('exchangeRateDisplay');
const lastUpdated = document.getElementById('lastUpdated');

// ===== CURRENCY DATA AND API =====

// Extensive currency list with names
const currencies = {
    'AED': 'UAE Dirham',
    'AFN': 'Afghan Afghani',
    'ALL': 'Albanian Lek',
    'AMD': 'Armenian Dram',
    'ANG': 'Netherlands Antillean Guilder',
    'AOA': 'Angolan Kwanza',
    'ARS': 'Argentine Peso',
    'AUD': 'Australian Dollar',
    'AWG': 'Aruban Florin',
    'AZN': 'Azerbaijani Manat',
    'BAM': 'Bosnia-Herzegovina Convertible Mark',
    'BBD': 'Barbadian Dollar',
    'BDT': 'Bangladeshi Taka',
    'BGN': 'Bulgarian Lev',
    'BHD': 'Bahraini Dinar',
    'BIF': 'Burundian Franc',
    'BMD': 'Bermudan Dollar',
    'BND': 'Brunei Dollar',
    'BOB': 'Bolivian Boliviano',
    'BRL': 'Brazilian Real',
    'BSD': 'Bahamian Dollar',
    'BTN': 'Bhutanese Ngultrum',
    'BWP': 'Botswanan Pula',
    'BYN': 'Belarusian Ruble',
    'BZD': 'Belize Dollar',
    'CAD': 'Canadian Dollar',
    'CDF': 'Congolese Franc',
    'CHF': 'Swiss Franc',
    'CLP': 'Chilean Peso',
    'CNY': 'Chinese Yuan',
    'COP': 'Colombian Peso',
    'CRC': 'Costa Rican Colón',
    'CUP': 'Cuban Peso',
    'CVE': 'Cape Verdean Escudo',
    'CZK': 'Czech Republic Koruna',
    'DJF': 'Djiboutian Franc',
    'DKK': 'Danish Krone',
    'DOP': 'Dominican Peso',
    'DZD': 'Algerian Dinar',
    'EGP': 'Egyptian Pound',
    'ERN': 'Eritrean Nakfa',
    'ETB': 'Ethiopian Birr',
    'EUR': 'Euro',
    'FJD': 'Fijian Dollar',
    'FKP': 'Falkland Islands Pound',
    'GBP': 'British Pound Sterling',
    'GEL': 'Georgian Lari',
    'GGP': 'Guernsey Pound',
    'GHS': 'Ghanaian Cedi',
    'GIP': 'Gibraltar Pound',
    'GMD': 'Gambian Dalasi',
    'GNF': 'Guinean Franc',
    'GTQ': 'Guatemalan Quetzal',
    'GYD': 'Guyanaese Dollar',
    'HKD': 'Hong Kong Dollar',
    'HNL': 'Honduran Lempira',
    'HRK': 'Croatian Kuna',
    'HTG': 'Haitian Gourde',
    'HUF': 'Hungarian Forint',
    'IDR': 'Indonesian Rupiah',
    'ILS': 'Israeli New Sheqel',
    'IMP': 'Manx pound',
    'INR': 'Indian Rupee',
    'IQD': 'Iraqi Dinar',
    'IRR': 'Iranian Rial',
    'ISK': 'Icelandic Króna',
    'JEP': 'Jersey Pound',
    'JMD': 'Jamaican Dollar',
    'JOD': 'Jordanian Dinar',
    'JPY': 'Japanese Yen',
    'KES': 'Kenyan Shilling',
    'KGS': 'Kyrgystani Som',
    'KHR': 'Cambodian Riel',
    'KMF': 'Comorian Franc',
    'KPW': 'North Korean Won',
    'KRW': 'South Korean Won',
    'KWD': 'Kuwaiti Dinar',
    'KYD': 'Cayman Islands Dollar',
    'KZT': 'Kazakhstani Tenge',
    'LAK': 'Laotian Kip',
    'LBP': 'Lebanese Pound',
    'LKR': 'Sri Lankan Rupee',
    'LRD': 'Liberian Dollar',
    'LSL': 'Lesotho Loti',
    'LYD': 'Libyan Dinar',
    'MAD': 'Moroccan Dirham',
    'MDL': 'Moldovan Leu',
    'MGA': 'Malagasy Ariary',
    'MKD': 'Macedonian Denar',
    'MMK': 'Myanma Kyat',
    'MNT': 'Mongolian Tugrik',
    'MOP': 'Macanese Pataca',
    'MRU': 'Mauritanian Ouguiya',
    'MUR': 'Mauritian Rupee',
    'MVR': 'Maldivian Rufiyaa',
    'MWK': 'Malawian Kwacha',
    'MXN': 'Mexican Peso',
    'MYR': 'Malaysian Ringgit',
    'MZN': 'Mozambican Metical',
    'NAD': 'Namibian Dollar',
    'NGN': 'Nigerian Naira',
    'NIO': 'Nicaraguan Córdoba',
    'NOK': 'Norwegian Krone',
    'NPR': 'Nepalese Rupee',
    'NZD': 'New Zealand Dollar',
    'OMR': 'Omani Rial',
    'PAB': 'Panamanian Balboa',
    'PEN': 'Peruvian Nuevo Sol',
    'PGK': 'Papua New Guinean Kina',
    'PHP': 'Philippine Peso',
    'PKR': 'Pakistani Rupee',
    'PLN': 'Polish Zloty',
    'PYG': 'Paraguayan Guarani',
    'QAR': 'Qatari Rial',
    'RON': 'Romanian Leu',
    'RSD': 'Serbian Dinar',
    'RUB': 'Russian Ruble',
    'RWF': 'Rwandan Franc',
    'SAR': 'Saudi Riyal',
    'SBD': 'Solomon Islands Dollar',
    'SCR': 'Seychellois Rupee',
    'SDG': 'Sudanese Pound',
    'SEK': 'Swedish Krona',
    'SGD': 'Singapore Dollar',
    'SHP': 'Saint Helena Pound',
    'SLE': 'Sierra Leonean Leone',
    'SOS': 'Somali Shilling',
    'SRD': 'Surinamese Dollar',
    'SSP': 'South Sudanese Pound',
    'STN': 'São Tomé and Príncipe Dobra',
    'SYP': 'Syrian Pound',
    'SZL': 'Swazi Lilangeni',
    'THB': 'Thai Baht',
    'TJS': 'Tajikistani Somoni',
    'TMT': 'Turkmenistani Manat',
    'TND': 'Tunisian Dinar',
    'TOP': 'Tongan Paʻanga',
    'TRY': 'Turkish Lira',
    'TTD': 'Trinidad and Tobago Dollar',
    'TWD': 'New Taiwan Dollar',
    'TZS': 'Tanzanian Shilling',
    'UAH': 'Ukrainian Hryvnia',
    'UGX': 'Ugandan Shilling',
    'USD': 'US Dollar',
    'UYU': 'Uruguayan Peso',
    'UZS': 'Uzbekistan Som',
    'VED': 'Venezuelan Bolívar',
    'VND': 'Vietnamese Dong',
    'VUV': 'Vanuatu Vatu',
    'WST': 'Samoan Tala',
    'XAF': 'CFA Franc BEAC',
    'XCD': 'East Caribbean Dollar',
    'XDR': 'Special Drawing Rights',
    'XOF': 'CFA Franc BCEAO',
    'XPF': 'CFP Franc',
    'YER': 'Yemeni Rial',
    'ZAR': 'South African Rand',
    'ZMW': 'Zambian Kwacha',
    'ZWL': 'Zimbabwean Dollar'
};

// Exchange rates cache
let exchangeRates = {};
let lastFetchTime = null;
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

// Fetch exchange rates from API
async function fetchExchangeRates() {
    try {
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
        const data = await response.json();
        
        if (data && data.rates) {
            exchangeRates = data.rates;
            lastFetchTime = Date.now();
            
            // Update last updated display
            if (lastUpdated) {
                const updateDate = new Date(data.date || Date.now());
                lastUpdated.textContent = updateDate.toLocaleDateString() + ' ' + updateDate.toLocaleTimeString();
            }
            
            return true;
        }
        return false;
    } catch (error) {
        console.error('Error fetching exchange rates:', error);
        showNotification('Unable to fetch latest exchange rates. Using cached data.', 'warning');
        return false;
    }
}

// Check if rates need to be refreshed
function needsRefresh() {
    return !lastFetchTime || (Date.now() - lastFetchTime) > CACHE_DURATION;
}

// Get exchange rate between two currencies
function getExchangeRate(from, to) {
    if (from === to) return 1;
    
    // Convert via USD if needed
    if (from === 'USD') {
        return exchangeRates[to] || 1;
    } else if (to === 'USD') {
        return 1 / (exchangeRates[from] || 1);
    } else {
        const fromRate = exchangeRates[from] || 1;
        const toRate = exchangeRates[to] || 1;
        return toRate / fromRate;
    }
}

// ===== NOTIFICATION SYSTEM =====

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        max-width: 300px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        transition: all 0.3s ease;
    `;
    
    // Set background color based on type
    switch (type) {
        case 'success':
            notification.style.backgroundColor = '#10b981';
            break;
        case 'error':
            notification.style.backgroundColor = '#ef4444';
            break;
        case 'warning':
            notification.style.backgroundColor = '#f59e0b';
            break;
        default:
            notification.style.backgroundColor = '#3b82f6';
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== CURRENCY CONVERTER FUNCTIONS =====

// Populate currency dropdowns
function populateCurrencyDropdowns() {
    if (!fromCurrency || !toCurrency) return;
    
    // Clear existing options
    fromCurrency.innerHTML = '';
    toCurrency.innerHTML = '';
    
    // Add currency options
    Object.entries(currencies).forEach(([code, name]) => {
        const fromOption = document.createElement('option');
        fromOption.value = code;
        fromOption.textContent = `${code} - ${name}`;
        fromCurrency.appendChild(fromOption);
        
        const toOption = document.createElement('option');
        toOption.value = code;
        toOption.textContent = `${code} - ${name}`;
        toCurrency.appendChild(toOption);
    });
    
    // Set default values
    fromCurrency.value = 'USD';
    toCurrency.value = 'EUR';
}

// Convert currency
async function convertCurrency() {
    if (!currencyAmount || !fromCurrency || !toCurrency || !currencyResult) return;
    
    const amount = parseFloat(currencyAmount.value);
    if (isNaN(amount) || amount <= 0) {
        currencyResult.textContent = '';
        if (currencyResultCode) currencyResultCode.textContent = '';
        if (exchangeRateDisplay) exchangeRateDisplay.textContent = '';
        return;
    }
    
    const from = fromCurrency.value;
    const to = toCurrency.value;
    
    // Fetch rates if needed
    if (needsRefresh()) {
        showNotification('Fetching latest exchange rates...', 'info');
        await fetchExchangeRates();
    }
    
    // Calculate conversion
    const rate = getExchangeRate(from, to);
    const result = amount * rate;
    
    // Display result
    currencyResult.textContent = formatCurrency(result);
    if (currencyResultCode) {
        currencyResultCode.textContent = to;
    }
    
    // Display exchange rate
    if (exchangeRateDisplay) {
        exchangeRateDisplay.textContent = `1 ${from} = ${formatCurrency(rate)} ${to}`;
    }
}

// Format currency value
function formatCurrency(value) {
    if (value >= 1000000) {
        return (value / 1000000).toFixed(2) + 'M';
    } else if (value >= 1000) {
        return (value / 1000).toFixed(2) + 'K';
    } else if (value >= 1) {
        return value.toFixed(2);
    } else if (value >= 0.01) {
        return value.toFixed(4);
    } else {
        return value.toExponential(2);
    }
}

// Swap currencies
function swapCurrencies() {
    if (!fromCurrency || !toCurrency) return;
    
    const temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
    
    // Trigger conversion
    convertCurrency();
}

// Initialize currency converter
async function initializeCurrencyConverter() {
    console.log('🔄 Initializing currency converter...');
    console.log('📋 Currency interface element:', currencyInterface);
    console.log('📋 From currency element:', fromCurrency);
    console.log('📋 To currency element:', toCurrency);
    console.log('📋 Currency amount element:', currencyAmount);
    
    populateCurrencyDropdowns();
    
    // Debug: Check if dropdowns were populated
    if (fromCurrency && toCurrency) {
        console.log('✅ From currency options count:', fromCurrency.options.length);
        console.log('✅ To currency options count:', toCurrency.options.length);
        console.log('✅ From currency value:', fromCurrency.value);
        console.log('✅ To currency value:', toCurrency.value);
    }
    
    // Fetch initial exchange rates
    showNotification('Loading exchange rates...', 'info');
    const success = await fetchExchangeRates();
    
    if (success) {
        showNotification('Exchange rates loaded successfully!', 'success');
        console.log('✅ Exchange rates loaded successfully');
    } else {
        showNotification('Failed to load exchange rates. Please try again later.', 'error');
        console.log('❌ Failed to load exchange rates');
    }
}
const converterUnits = {
    length: {
        name: 'Length',
        units: {
            'mm': { name: 'Millimeters', factor: 0.001 },
            'cm': { name: 'Centimeters', factor: 0.01 },
            'm': { name: 'Meters', factor: 1 },
            'km': { name: 'Kilometers', factor: 1000 },
            'in': { name: 'Inches', factor: 0.0254 },
            'ft': { name: 'Feet', factor: 0.3048 },
            'yd': { name: 'Yards', factor: 0.9144 },
            'mi': { name: 'Miles', factor: 1609.344 }
        }
    },
    weight: {
        name: 'Weight',
        units: {
            'mg': { name: 'Milligrams', factor: 0.000001 },
            'g': { name: 'Grams', factor: 0.001 },
            'kg': { name: 'Kilograms', factor: 1 },
            'oz': { name: 'Ounces', factor: 0.0283495 },
            'lb': { name: 'Pounds', factor: 0.453592 },
            'ton': { name: 'Tons', factor: 1000 }
        }
    },
    area: {
        name: 'Area',
        units: {
            'mm2': { name: 'Square Millimeters', factor: 0.000001 },
            'cm2': { name: 'Square Centimeters', factor: 0.0001 },
            'm2': { name: 'Square Meters', factor: 1 },
            'km2': { name: 'Square Kilometers', factor: 1000000 },
            'in2': { name: 'Square Inches', factor: 0.00064516 },
            'ft2': { name: 'Square Feet', factor: 0.092903 },
            'acre': { name: 'Acres', factor: 4046.86 }
        }
    },
    volume: {
        name: 'Volume',
        units: {
            'ml': { name: 'Milliliters', factor: 0.001 },
            'l': { name: 'Liters', factor: 1 },
            'm3': { name: 'Cubic Meters', factor: 1000 },
            'tsp': { name: 'Teaspoons', factor: 0.00492892 },
            'tbsp': { name: 'Tablespoons', factor: 0.0147868 },
            'cup': { name: 'Cups', factor: 0.236588 },
            'pt': { name: 'Pints', factor: 0.473176 },
            'qt': { name: 'Quarts', factor: 0.946353 },
            'gal': { name: 'Gallons', factor: 3.78541 }
        }
    },
    temperature: {
        name: 'Temperature',
        units: {
            'c': { name: 'Celsius' },
            'f': { name: 'Fahrenheit' },
            'k': { name: 'Kelvin' }
        }
    },
    time: {
        name: 'Time',
        units: {
            'ms': { name: 'Milliseconds', factor: 0.001 },
            's': { name: 'Seconds', factor: 1 },
            'min': { name: 'Minutes', factor: 60 },
            'h': { name: 'Hours', factor: 3600 },
            'day': { name: 'Days', factor: 86400 },
            'week': { name: 'Weeks', factor: 604800 },
            'month': { name: 'Months', factor: 2629746 },
            'year': { name: 'Years', factor: 31556952 }
        }
    },
    speed: {
        name: 'Speed',
        units: {
            'mps': { name: 'Meters per Second', factor: 1 },
            'kph': { name: 'Kilometers per Hour', factor: 0.277778 },
            'mph': { name: 'Miles per Hour', factor: 0.44704 },
            'fps': { name: 'Feet per Second', factor: 0.3048 },
            'knot': { name: 'Knots', factor: 0.514444 }
        }
    },
    'data-storage': {
        name: 'Data Storage',
        units: {
            'b': { name: 'Bytes', factor: 1 },
            'kb': { name: 'Kilobytes', factor: 1024 },
            'mb': { name: 'Megabytes', factor: 1048576 },
            'gb': { name: 'Gigabytes', factor: 1073741824 },
            'tb': { name: 'Terabytes', factor: 1099511627776 }
        }
    },
    currency: {
        name: 'Currency',
        units: {
            'usd': { name: 'US Dollar', factor: 1 },
            'eur': { name: 'Euro', factor: 0.85 },
            'gbp': { name: 'British Pound', factor: 0.73 },
            'jpy': { name: 'Japanese Yen', factor: 110 },
            'cad': { name: 'Canadian Dollar', factor: 1.25 },
            'aud': { name: 'Australian Dollar', factor: 1.35 }
        }
    },
    energy: {
        name: 'Energy',
        units: {
            'j': { name: 'Joules', factor: 1 },
            'kj': { name: 'Kilojoules', factor: 1000 },
            'cal': { name: 'Calories', factor: 4.184 },
            'kcal': { name: 'Kilocalories', factor: 4184 },
            'wh': { name: 'Watt Hours', factor: 3600 },
            'kwh': { name: 'Kilowatt Hours', factor: 3600000 }
        }
    },
    power: {
        name: 'Power',
        units: {
            'w': { name: 'Watts', factor: 1 },
            'kw': { name: 'Kilowatts', factor: 1000 },
            'hp': { name: 'Horsepower', factor: 745.7 },
            'btu': { name: 'BTU per Hour', factor: 0.293071 }
        }
    },
    pressure: {
        name: 'Pressure',
        units: {
            'pa': { name: 'Pascals', factor: 1 },
            'kpa': { name: 'Kilopascals', factor: 1000 },
            'bar': { name: 'Bars', factor: 100000 },
            'psi': { name: 'PSI', factor: 6894.76 },
            'atm': { name: 'Atmospheres', factor: 101325 }
        }
    },
    angle: {
        name: 'Angle',
        units: {
            'deg': { name: 'Degrees', factor: 1 },
            'rad': { name: 'Radians', factor: 57.2958 },
            'grad': { name: 'Gradians', factor: 0.9 }
        }
    },
    density: {
        name: 'Density',
        units: {
            'kgm3': { name: 'kg/m³', factor: 1 },
            'gcm3': { name: 'g/cm³', factor: 1000 },
            'lbft3': { name: 'lb/ft³', factor: 16.0185 }
        }
    },
    'fuel-consumption': {
        name: 'Fuel Consumption',
        units: {
            'mpg': { name: 'Miles per Gallon', factor: 1 },
            'kml': { name: 'Kilometers per Liter', factor: 2.35214 },
            'l100km': { name: 'Liters per 100km', factor: 235.214 }
        }
    },
    cooking: {
        name: 'Cooking',
        units: {
            'tsp': { name: 'Teaspoons', factor: 1 },
            'tbsp': { name: 'Tablespoons', factor: 3 },
            'cup': { name: 'Cups', factor: 48 },
            'oz': { name: 'Fluid Ounces', factor: 6 },
            'pt': { name: 'Pints', factor: 96 },
            'qt': { name: 'Quarts', factor: 192 },
            'gal': { name: 'Gallons', factor: 768 }
        }
    }
};

// ===== NAVIGATION FUNCTIONALITY =====

// Mobile Menu Toggle
if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
        
        // Animate hamburger lines
        const lines = mobileMenuToggle.querySelectorAll('.hamburger-line');
        lines.forEach((line, index) => {
            if (mobileMenuToggle.classList.contains('active')) {
                if (index === 0) line.style.transform = 'rotate(45deg) translate(5px, 5px)';
                if (index === 1) line.style.opacity = '0';
                if (index === 2) line.style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                line.style.transform = '';
                line.style.opacity = '';
            }
        });
    });
}

// Categories Dropdown
if (categoriesDropdown) {
    categoriesDropdown.addEventListener('click', toggleCategoriesDropdown);
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        const dropdownParent = categoriesDropdown.closest('.dropdown');
        if (dropdownParent && !dropdownParent.contains(e.target)) {
            dropdownParent.classList.remove('active');
            categoriesDropdown.setAttribute('aria-expanded', 'false');
        }
    });
    
    // Close dropdown on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const dropdownParent = categoriesDropdown.closest('.dropdown');
            if (dropdownParent && dropdownParent.classList.contains('active')) {
                dropdownParent.classList.remove('active');
                categoriesDropdown.setAttribute('aria-expanded', 'false');
                categoriesDropdown.focus();
            }
        }
    });
}

// ===== NAVIGATION FUNCTIONALITY =====

function toggleMobileMenu() {
    if (navMenu) {
        navMenu.classList.toggle('active');
        
        // Update aria-expanded for accessibility
        const isExpanded = navMenu.classList.contains('active');
        if (mobileMenuToggle) {
            mobileMenuToggle.setAttribute('aria-expanded', isExpanded);
        }
        
        // Close categories dropdown if open
        const categoriesDropdown = document.querySelector('.categories-dropdown');
        if (categoriesDropdown) {
            categoriesDropdown.classList.remove('active');
        }
    }
}

function toggleCategoriesDropdown(e) {
    e.preventDefault();
    e.stopPropagation();
    const dropdownParent = categoriesDropdown.closest('.dropdown');
    if (dropdownParent) {
        dropdownParent.classList.toggle('active');
        
        // Update ARIA attributes
        const isExpanded = dropdownParent.classList.contains('active');
        categoriesDropdown.setAttribute('aria-expanded', isExpanded);
    }
}

// ===== ENHANCED CONVERTER FUNCTIONALITY =====

function populateUnitsGrid(type) {
    const units = converterUnits[type]?.units || {};
    const unitKeys = Object.keys(units);
    
    if (!unitsGrid) return;
    
    // Clear existing grid
    unitsGrid.innerHTML = '';
    
    if (unitKeys.length === 0) {
        unitsGrid.innerHTML = '<p class="no-units">No units available for this converter type.</p>';
        return;
    }
    
    // Create unit cards for each unit
    unitKeys.forEach(key => {
        const unit = units[key];
        const unitCard = document.createElement('div');
        unitCard.className = 'unit-card';
        unitCard.dataset.unit = key;
        
        unitCard.innerHTML = `
            <div class="unit-name">${unit.name}</div>
            <div class="unit-value" id="value-${key}">-</div>
            <div class="unit-symbol">${key.toUpperCase()}</div>
        `;
        
        unitsGrid.appendChild(unitCard);
    });
    
    // Update conversion info
    updateConversionInfo(type);
}

function convertAllUnits() {
    const type = converterType?.value;
    const inputValue = parseFloat(converterInput?.value);
    
    if (!type || !converterInput || isNaN(inputValue) || inputValue === '') {
        clearAllValues();
        return;
    }
    
    const units = converterUnits[type]?.units || {};
    const unitKeys = Object.keys(units);
    
    // Convert to all units
    unitKeys.forEach(unitKey => {
        const valueElement = document.getElementById(`value-${unitKey}`);
        if (!valueElement) return;
        
        let convertedValue;
        
        // Special handling for temperature
        if (type === 'temperature') {
            // For temperature, we'll assume input is in Celsius and convert to others
            convertedValue = convertTemperatureFromCelsius(inputValue, unitKey);
        } else {
            // Standard factor-based conversion
            // Assume input is in the first unit of the list
            const baseUnit = unitKeys[0];
            const baseFactor = units[baseUnit]?.factor || 1;
            const targetFactor = units[unitKey]?.factor || 1;
            
            // Convert input to base unit, then to target unit
            const baseValue = inputValue * baseFactor;
            convertedValue = baseValue / targetFactor;
        }
        
        // Format and display result
        valueElement.textContent = formatResult(convertedValue);
        
        // Highlight the base unit (first unit for non-temperature, Celsius for temperature)
        const unitCard = valueElement.closest('.unit-card');
        if (unitCard) {
            const isBaseUnit = (type === 'temperature' && unitKey === 'c') || 
                             (type !== 'temperature' && unitKey === unitKeys[0]);
            
            if (isBaseUnit && inputValue !== 0) {
                unitCard.classList.add('highlight');
            } else {
                unitCard.classList.remove('highlight');
            }
        }
    });
    
    updateConversionInfo(type, inputValue);
}

function convertTemperatureFromCelsius(celsius, targetUnit) {
    switch (targetUnit) {
        case 'c':
            return celsius;
        case 'f':
            return celsius * 9/5 + 32;
        case 'k':
            return celsius + 273.15;
        default:
            return 0;
    }
}

function formatResult(value) {
    if (Math.abs(value) >= 1000000) {
        return value.toExponential(6);
    } else if (Math.abs(value) < 0.001 && value !== 0) {
        return value.toExponential(6);
    } else {
        return parseFloat(value.toFixed(8)).toString();
    }
}

function clearAllValues() {
    const valueElements = document.querySelectorAll('[id^="value-"]');
    valueElements.forEach(element => {
        element.textContent = '-';
    });
    
    // Remove all highlights
    const unitCards = document.querySelectorAll('.unit-card');
    unitCards.forEach(card => {
        card.classList.remove('highlight');
    });
    
    if (conversionInfo) {
        const type = converterType?.value;
        updateConversionInfo(type);
    }
}

function updateConversionInfo(type, inputValue = null) {
    if (!conversionInfo) return;
    
    const converterData = converterUnits[type];
    if (!converterData) {
        conversionInfo.innerHTML = '<p class="info-text">Select a converter type to begin</p>';
        return;
    }
    
    if (inputValue !== null && !isNaN(inputValue)) {
        const unitCount = Object.keys(converterData.units).length;
        conversionInfo.innerHTML = `
            <p class="info-text">
                Converting <strong>${inputValue}</strong> across <strong>${unitCount}</strong> ${converterData.name.toLowerCase()} units
            </p>
        `;
    } else {
        conversionInfo.innerHTML = `
            <p class="info-text">
                Enter a value to convert between ${converterData.name.toLowerCase()} units
            </p>
        `;
    }
}

function clearConverter() {
    if (converterInput) {
        converterInput.value = '';
    }
    clearAllValues();
}

// ===== EVENT LISTENERS =====

// Navigation
if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);
}

// Duplicate event listener removed - keeping the first one only

// Converter functionality
const clearBtn = document.getElementById('clearBtn');

if (converterType) {
    converterType.addEventListener('change', function() {
        const selectedType = this.value;
        console.log('=== CONVERTER TYPE CHANGE ===');
        console.log('Converter type changed to:', selectedType);
        console.log('Currency interface element:', currencyInterface);
        console.log('Currency interface exists:', !!currencyInterface);
        
        // Show/hide appropriate interfaces
        if (selectedType === 'currency') {
            console.log('=== SHOWING CURRENCY INTERFACE ===');
            
            // Ensure the converter-interface parent is visible
            const converterInterface = document.querySelector('.converter-interface');
            if (converterInterface) {
                converterInterface.style.display = 'block';
                console.log('Ensured converter-interface parent is visible');
            }
            
            // Show currency interface, hide regular converter
            if (currencyInterface) {
                console.log('Before: Currency interface display:', getComputedStyle(currencyInterface).display);
                currencyInterface.style.display = 'block';
                console.log('After: Currency interface display:', getComputedStyle(currencyInterface).display);
                 console.log('Currency interface visibility:', getComputedStyle(currencyInterface).visibility);
                 console.log('Currency interface opacity:', getComputedStyle(currencyInterface).opacity);
                 
                 // Check dimensions and positioning
                 const rect = currencyInterface.getBoundingClientRect();
                 console.log('Currency interface dimensions:', {
                     width: rect.width,
                     height: rect.height,
                     top: rect.top,
                     left: rect.left,
                     bottom: rect.bottom,
                     right: rect.right
                 });
                 console.log('Currency interface offsetHeight:', currencyInterface.offsetHeight);
                 console.log('Currency interface offsetWidth:', currencyInterface.offsetWidth);
                 console.log('Currency interface scrollHeight:', currencyInterface.scrollHeight);
                 console.log('Currency interface scrollWidth:', currencyInterface.scrollWidth);
                 
                 // Scroll to currency interface to ensure it's visible
                 setTimeout(() => {
                     currencyInterface.scrollIntoView({ 
                         behavior: 'smooth', 
                         block: 'start',
                         inline: 'nearest'
                     });
                     console.log('Scrolled to currency interface');
                 }, 100);
                
                // Check if child elements exist
                const currencyRows = currencyInterface.querySelectorAll('.currency-conversion-row');
                console.log('Currency conversion rows found:', currencyRows.length);
                currencyRows.forEach((row, index) => {
                    console.log(`Row ${index} display:`, getComputedStyle(row).display);
                    console.log(`Row ${index} visibility:`, getComputedStyle(row).visibility);
                });
                
                // Check dropdowns
                console.log('From currency dropdown:', fromCurrency);
                console.log('To currency dropdown:', toCurrency);
                console.log('Currency amount input:', currencyAmount);
                
                if (fromCurrency) {
                    console.log('From currency options count:', fromCurrency.options.length);
                }
                if (toCurrency) {
                    console.log('To currency options count:', toCurrency.options.length);
                }
            } else {
                console.log('ERROR: Currency interface element not found!');
            }
            
            // Hide specific elements instead of their parents
            if (unitsGrid) {
                unitsGrid.style.display = 'none';
                console.log('Hidden units grid');
            }
            if (converterInput) {
                converterInput.style.display = 'none';
                console.log('Hidden converter input');
            }
            // Hide the conversion info that shows "enter a value to convert between length units"
            if (conversionInfo) {
                conversionInfo.style.display = 'none';
                console.log('Hidden conversion info');
            }
        } else {
            console.log('=== HIDING CURRENCY INTERFACE ===');
            // Show regular converter, hide currency interface
            if (currencyInterface) {
                currencyInterface.style.display = 'none';
            }
            // Show regular converter elements
            if (unitsGrid) {
                unitsGrid.style.display = 'grid';
            }
            if (converterInput) {
                converterInput.style.display = 'block';
            }
            // Show the conversion info for regular converters
            if (conversionInfo) {
                conversionInfo.style.display = 'block';
            }
            populateUnitsGrid(selectedType);
            clearAllValues();
        }
    });
}

if (converterInput) {
    converterInput.addEventListener('input', debounce(convertAllUnits, 300));
    converterInput.addEventListener('keyup', debounce(convertAllUnits, 300));
}

if (clearBtn) {
    clearBtn.addEventListener('click', clearConverter);
}

// Currency converter event listeners
if (currencyAmount) {
    currencyAmount.addEventListener('input', debounce(convertCurrency, 300));
    currencyAmount.addEventListener('keyup', debounce(convertCurrency, 300));
}

if (fromCurrency) {
    fromCurrency.addEventListener('change', convertCurrency);
}

if (toCurrency) {
    toCurrency.addEventListener('change', convertCurrency);
}

if (currencySwapBtn) {
    currencySwapBtn.addEventListener('click', swapCurrencies);
}

// Initialize converter on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded'); // Debug log
    console.log('converterType element:', converterType); // Debug log
    console.log('currencyInterface element:', currencyInterface); // Debug log
    
    if (converterType && converterType.value) {
        console.log('Initial converter type:', converterType.value); // Debug log
        populateUnitsGrid(converterType.value);
    }
    
    // Initialize currency converter if currency interface exists
    if (currencyInterface) {
        console.log('Initializing currency converter'); // Debug log
        initializeCurrencyConverter();
    } else {
        console.log('Currency interface not found during initialization'); // Debug log
    }
});

// ===== SEARCH FUNCTIONALITY =====

const searchInput = document.querySelector('.search-input');
const searchBtn = document.querySelector('.search-btn');

if (searchInput && searchBtn) {
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

function performSearch() {
    const query = searchInput.value.trim();
    if (query) {
        // In a real implementation, this would search through calculators
        console.log('Searching for:', query);
        
        // Show search results or redirect to search page
        // For now, we'll just show an alert
        showNotification(`Searching for "${query}"...`, 'info');
    }
}

// ===== NEWSLETTER FUNCTIONALITY =====

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const emailInput = newsletterForm.querySelector('.newsletter-input');
        const email = emailInput.value.trim();
        
        if (validateEmail(email)) {
            // Simulate newsletter subscription
            showNotification('Thank you for subscribing! Check your email for confirmation.', 'success');
            emailInput.value = '';
        } else {
            showNotification('Please enter a valid email address.', 'error');
        }
    });
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== NOTIFICATION SYSTEM =====

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" aria-label="Close notification">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: white;
        border: 1px solid #e2e8f0;
        border-radius: 0.75rem;
        box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);
        padding: 1rem 1.5rem;
        max-width: 400px;
        z-index: 1001;
        transform: translateX(100%);
        transition: transform 0.3s ease-in-out;
    `;
    
    // Type-specific styling
    if (type === 'success') {
        notification.style.borderLeftColor = '#10b981';
        notification.style.borderLeftWidth = '4px';
    } else if (type === 'error') {
        notification.style.borderLeftColor = '#ef4444';
        notification.style.borderLeftWidth = '4px';
    } else if (type === 'info') {
        notification.style.borderLeftColor = '#0ea5e9';
        notification.style.borderLeftWidth = '4px';
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        closeNotification(notification);
    });
    
    // Auto close after 5 seconds
    setTimeout(() => {
        closeNotification(notification);
    }, 5000);
}

function closeNotification(notification) {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// ===== SMOOTH SCROLLING =====

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 100;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== HEADER SCROLL EFFECT =====

let lastScrollTop = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add/remove scrolled class for styling
    if (scrollTop > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop;
});

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.category-card, .feature-item').forEach(el => {
    observer.observe(el);
});

// ===== KEYBOARD NAVIGATION =====

// Enhanced keyboard navigation for dropdown
document.addEventListener('keydown', (e) => {
    const activeDropdown = document.querySelector('.dropdown.active');
    if (activeDropdown && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
        e.preventDefault();
        const links = activeDropdown.querySelectorAll('.dropdown-link');
        const currentFocus = document.activeElement;
        let currentIndex = Array.from(links).indexOf(currentFocus);
        
        if (e.key === 'ArrowDown') {
            currentIndex = (currentIndex + 1) % links.length;
        } else {
            currentIndex = currentIndex <= 0 ? links.length - 1 : currentIndex - 1;
        }
        
        links[currentIndex].focus();
    }
});

// ===== PERFORMANCE OPTIMIZATIONS =====

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Debounced search
if (searchInput) {
    const debouncedSearch = debounce(() => {
        const query = searchInput.value.trim();
        if (query.length > 2) {
            // Perform live search suggestions
            console.log('Live search for:', query);
        }
    }, 300);
    
    searchInput.addEventListener('input', debouncedSearch);
}

// ===== ACCESSIBILITY ENHANCEMENTS =====

// Skip to main content link
const skipLink = document.createElement('a');
skipLink.href = '#main-content';
skipLink.textContent = 'Skip to main content';
skipLink.className = 'skip-link';
skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 6px;
    background: #000;
    color: #fff;
    padding: 8px;
    text-decoration: none;
    border-radius: 4px;
    z-index: 1002;
    transition: top 0.3s;
`;

skipLink.addEventListener('focus', () => {
    skipLink.style.top = '6px';
});

skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
});

document.body.insertBefore(skipLink, document.body.firstChild);

// ===== INITIALIZATION =====

document.addEventListener('DOMContentLoaded', () => {
    // Initialize converter with default type
    if (converterType) {
        populateUnitsGrid(converterType.value);
    }
    
    // Set active navigation item based on current page
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPath || 
            (currentPath === '/' && link.getAttribute('href') === '/')) {
            link.classList.add('active');
        }
    });
    
    // Show welcome notification on first visit
    if (!localStorage.getItem('hasVisited')) {
        setTimeout(() => {
            showNotification('Welcome to Docket One! Try our premium converters.', 'info');
            localStorage.setItem('hasVisited', 'true');
        }, 2000);
    }
    
    console.log('Docket One Premium Website with Converters Loaded Successfully! 🧮');
});

// ===== ERROR HANDLING =====

window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
    // In production, you might want to send this to an error tracking service
});

// ===== EXPORT FOR TESTING =====

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        convertValue,
        convertTemperature,
        validateEmail,
        formatResult,
        clearConverter,
        swapUnits
    };
}