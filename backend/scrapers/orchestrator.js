const { scrapeIdealista } = require('./idealista');
const { scrapeFotocasa } = require('./fotocasa');

async function scrapeAllSources() {
    console.log('🚀 Starting scrape of all sources...');
    const startTime = Date.now();

    const results = {
        sources: [],
        totalProperties: 0,
        duration: 0
    };

    try {
        // Scrape Idealista
        const idealistaResult = await scrapeIdealista(5);
        results.sources.push(idealistaResult);
        results.totalProperties += idealistaResult.count;

        // Scrape Fotocasa
        const fotocasaResult = await scrapeFotocasa(5);
        results.sources.push(fotocasaResult);
        results.totalProperties += fotocasaResult.count;

        results.duration = Date.now() - startTime;

        console.log(`✅ All sources scraped successfully in ${results.duration}ms`);
        console.log(`📊 Total properties: ${results.totalProperties}`);

        return results;
    } catch (error) {
        console.error('❌ Error in scraping orchestrator:', error);
        throw error;
    }
}

module.exports = {
    scrapeAllSources,
    scrapeIdealista,
    scrapeFotocasa
};
