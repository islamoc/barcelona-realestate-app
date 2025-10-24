const axios = require('axios');
const cheerio = require('cheerio');
const { delay, cleanPrice, extractNeighborhood, checkIfBankOwned } = require('../utils/helpers');
const Property = require('../models/Property');

async function scrapeFotocasa(pages = 5) {
    console.log(`🔍 Starting Fotocasa scrape (${pages} pages)...`);
    const properties = [];
    const baseUrl = 'https://www.fotocasa.es/es/comprar/viviendas/barcelona-capital/todas-las-zonas/l';

    for (let page = 1; page <= pages; page++) {
        try {
            const url = page === 1 ? baseUrl : `${baseUrl}/${page}`;
            console.log(`  Scraping page ${page}...`);

            const response = await axios.get(url, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
                }
            });

            const $ = cheerio.load(response.data);

            // Fotocasa uses different selectors - this is a simplified version
            $('.re-Card').each((i, elem) => {
                try {
                    const $elem = $(elem);
                    const title = $elem.find('.re-Card-title').text().trim();
                    const priceText = $elem.find('.re-Card-price').text();
                    const price = cleanPrice(priceText);

                    if (price === 0 || !title) return;

                    const location = $elem.find('.re-Card-location').text().trim();
                    const neighborhood = extractNeighborhood(location);

                    const features = $elem.find('.re-Card-features li').map((i, el) => 
                        $(el).text().trim()
                    ).get();

                    let bedrooms = 0, bathrooms = 0, squareMeters = 0;
                    features.forEach(feature => {
                        if (feature.includes('hab')) bedrooms = parseInt(feature);
                        if (feature.includes('baño')) bathrooms = parseInt(feature);
                        if (feature.includes('m²')) squareMeters = parseInt(feature);
                    });

                    const description = $elem.find('.re-Card-description').text().trim();
                    const url = 'https://www.fotocasa.es' + $elem.find('a').attr('href');
                    const isBankOwned = checkIfBankOwned($elem.html(), description);

                    const propertyId = `fotocasa-${Date.now()}-${i}`;

                    const property = {
                        externalId: propertyId,
                        title: title.substring(0, 200),
                        price,
                        location: {
                            address: location,
                            neighborhood,
                            city: 'Barcelona'
                        },
                        details: {
                            propertyType: 'Apartment',
                            bedrooms,
                            bathrooms,
                            squareMeters
                        },
                        listingInfo: {
                            source: 'Fotocasa',
                            url,
                            isBankOwned: isBankOwned.isBank,
                            bankName: isBankOwned.bankName,
                            isGovernmentOwned: false,
                            listingDate: new Date()
                        },
                        description: description.substring(0, 1000),
                        features: [],
                        scrapedAt: new Date(),
                        isActive: true
                    };

                    properties.push(property);
                } catch (itemError) {
                    console.error('  Error parsing item:', itemError.message);
                }
            });

            await delay(2500 + Math.random() * 1000);
        } catch (error) {
            console.error(`  Error scraping page ${page}:`, error.message);
        }
    }

    // Save to database
    console.log(`  Saving ${properties.length} properties to database...`);
    let savedCount = 0;

    for (const prop of properties) {
        try {
            await Property.findOneAndUpdate(
                { externalId: prop.externalId },
                prop,
                { upsert: true, new: true }
            );
            savedCount++;
        } catch (error) {
            console.error(`  Error saving property:`, error.message);
        }
    }

    console.log(`✅ Fotocasa scrape complete: ${savedCount} properties saved`);
    return { source: 'Fotocasa', count: savedCount };
}

module.exports = { scrapeFotocasa };
