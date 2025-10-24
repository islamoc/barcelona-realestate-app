const axios = require('axios');
const cheerio = require('cheerio');
const { delay, cleanPrice, extractNeighborhood, checkIfBankOwned } = require('../utils/helpers');
const Property = require('../models/Property');

async function scrapeIdealista(pages = 5) {
    console.log(`🔍 Starting Idealista scrape (${pages} pages)...`);
    const properties = [];
    const baseUrl = 'https://www.idealista.com/venta-viviendas/barcelona-barcelona/';

    for (let page = 1; page <= pages; page++) {
        try {
            const url = `${baseUrl}?pagina=${page}`;
            console.log(`  Scraping page ${page}...`);

            const response = await axios.get(url, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
                    'Accept-Language': 'en-US,en;q=0.5',
                }
            });

            const $ = cheerio.load(response.data);

            $('article.item').each((i, elem) => {
                try {
                    const $elem = $(elem);
                    const adId = $elem.attr('data-adid');
                    if (!adId) return;

                    const title = $elem.find('a.item-link').attr('title') || '';
                    const priceText = $elem.find('.item-price').text();
                    const price = cleanPrice(priceText);

                    if (price === 0) return; // Skip if no valid price

                    const location = $elem.find('.item-link').text().trim();
                    const neighborhood = extractNeighborhood(location);

                    // Extract details
                    const details = $elem.find('.item-detail').map((i, el) => $(el).text().trim()).get();
                    const bedrooms = parseInt(details[0]) || 0;
                    const bathrooms = parseInt(details[1]) || 0;
                    const sqmText = details.find(d => d.includes('m²')) || '';
                    const squareMeters = parseInt(sqmText.replace(/[^0-9]/g, '')) || 0;

                    const description = $elem.find('.item-description').text().trim();
                    const url = 'https://www.idealista.com' + $elem.find('a.item-link').attr('href');
                    const html = $elem.html();
                    const isBankOwned = checkIfBankOwned(html, description);

                    // Determine property type from title
                    let propertyType = 'Apartment';
                    if (title.toLowerCase().includes('house') || title.toLowerCase().includes('casa')) {
                        propertyType = 'House';
                    } else if (title.toLowerCase().includes('penthouse') || title.toLowerCase().includes('ático')) {
                        propertyType = 'Penthouse';
                    } else if (title.toLowerCase().includes('duplex')) {
                        propertyType = 'Duplex';
                    } else if (title.toLowerCase().includes('studio') || title.toLowerCase().includes('estudio')) {
                        propertyType = 'Studio';
                    } else if (title.toLowerCase().includes('loft')) {
                        propertyType = 'Loft';
                    }

                    const property = {
                        externalId: `idealista-${adId}`,
                        title: title.substring(0, 200),
                        price,
                        location: {
                            address: location,
                            neighborhood,
                            city: 'Barcelona'
                        },
                        details: {
                            propertyType,
                            bedrooms,
                            bathrooms,
                            squareMeters
                        },
                        listingInfo: {
                            source: 'Idealista',
                            url,
                            isBankOwned: isBankOwned.isBank,
                            bankName: isBankOwned.bankName,
                            isGovernmentOwned: false,
                            listingDate: new Date()
                        },
                        description: description.substring(0, 1000),
                        features: [],
                        images: [],
                        scrapedAt: new Date(),
                        isActive: true
                    };

                    properties.push(property);
                } catch (itemError) {
                    console.error('  Error parsing item:', itemError.message);
                }
            });

            await delay(2000 + Math.random() * 1000); // 2-3 second delay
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
            console.error(`  Error saving property ${prop.externalId}:`, error.message);
        }
    }

    console.log(`✅ Idealista scrape complete: ${savedCount} properties saved`);
    return { source: 'Idealista', count: savedCount, properties };
}

module.exports = { scrapeIdealista };
