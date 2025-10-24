function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function cleanPrice(priceText) {
    if (!priceText) return 0;
    const cleaned = priceText.replace(/[^0-9]/g, '');
    return parseInt(cleaned) || 0;
}

function extractNeighborhood(address) {
    const neighborhoods = [
        'Eixample', 'Gracia', 'Gràcia', 'Ciutat Vella', 'Sant Marti', 'Sant Martí',
        'Les Corts', 'Sarria-Sant Gervasi', 'Sarrià-Sant Gervasi',
        'Horta-Guinardo', 'Horta-Guinardó', 'Nou Barris',
        'Sant Andreu', 'Sants-Montjuic', 'Sants-Montjuïc',
        'Poblenou', 'Poble Nou', 'Born', 'Gothic', 'Gòtic',
        'Raval', 'Barceloneta'
    ];

    if (!address) return 'Barcelona';

    const lowerAddress = address.toLowerCase();
    for (const neighborhood of neighborhoods) {
        if (lowerAddress.includes(neighborhood.toLowerCase())) {
            // Return standardized name
            if (neighborhood.includes('Gràcia')) return 'Gracia';
            if (neighborhood.includes('Martí')) return 'Sant Marti';
            if (neighborhood.includes('Sarrià')) return 'Sarria-Sant Gervasi';
            if (neighborhood.includes('Guinardó')) return 'Horta-Guinardo';
            if (neighborhood.includes('Montjuïc')) return 'Sants-Montjuic';
            return neighborhood;
        }
    }

    return 'Barcelona';
}

function checkIfBankOwned(html, description = '') {
    const bankKeywords = {
        'sareb': 'SAREB',
        'altamira': 'Altamira',
        'solvia': 'Solvia',
        'servihabitat': 'Servihabitat',
        'banco': 'Bank',
        'bank owned': 'Bank',
        'bank repossession': 'Bank',
        'foreclosure': 'Bank',
        'ejecución': 'Bank'
    };

    const text = (html + ' ' + description).toLowerCase();

    for (const [keyword, bankName] of Object.entries(bankKeywords)) {
        if (text.includes(keyword)) {
            return { isBank: true, bankName };
        }
    }

    return { isBank: false, bankName: null };
}

function calculateDaysOnMarket(listingDate) {
    if (!listingDate) return 0;
    const today = new Date();
    const listed = new Date(listingDate);
    const diffTime = Math.abs(today - listed);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

function categorizeMarketTime(days) {
    if (days <= 7) return { label: 'NEW', color: 'green', priority: 1 };
    if (days <= 30) return { label: 'RECENT', color: 'blue', priority: 2 };
    if (days <= 60) return { label: 'AVAILABLE', color: 'orange', priority: 3 };
    return { label: 'LONG LISTED', color: 'red', priority: 4 };
}

module.exports = {
    delay,
    cleanPrice,
    extractNeighborhood,
    checkIfBankOwned,
    calculateDaysOnMarket,
    categorizeMarketTime
};
