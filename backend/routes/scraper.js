const express = require('express');
const router = express.Router();
const { scrapeAllSources, scrapeIdealista, scrapeFotocasa } = require('../scrapers/orchestrator');

// Trigger manual scrape of all sources
router.post('/all', async (req, res) => {
    try {
        res.json({ 
            message: 'Scraping started in background',
            status: 'processing'
        });

        // Run scraping in background
        scrapeAllSources()
            .then(results => {
                console.log('✅ Scraping completed:', results);
            })
            .catch(error => {
                console.error('❌ Scraping failed:', error);
            });
    } catch (error) {
        res.status(500).json({ error: 'Failed to start scraping' });
    }
});

// Trigger scrape of specific source
router.post('/:source', async (req, res) => {
    const { source } = req.params;

    try {
        let result;

        switch(source.toLowerCase()) {
            case 'idealista':
                result = await scrapeIdealista();
                break;
            case 'fotocasa':
                result = await scrapeFotocasa();
                break;
            default:
                return res.status(400).json({ error: 'Invalid source' });
        }

        res.json({
            message: `Scraped ${result.count} properties from ${source}`,
            ...result
        });
    } catch (error) {
        console.error(`Error scraping ${source}:`, error);
        res.status(500).json({ error: `Failed to scrape ${source}` });
    }
});

// Get scraping status
router.get('/status', (req, res) => {
    res.json({
        status: 'available',
        sources: ['idealista', 'fotocasa', 'habitaclia'],
        lastRun: new Date().toISOString()
    });
});

module.exports = router;
