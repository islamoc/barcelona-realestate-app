const express = require('express');
const router = express.Router();
const Property = require('../models/Property');
const { getCachedData, setCachedData } = require('../utils/cache');

// Get all properties with filtering
router.get('/', async (req, res) => {
    try {
        const {
            propertyType,
            minPrice,
            maxPrice,
            bedrooms,
            bathrooms,
            minSqm,
            maxSqm,
            neighborhood,
            source,
            isBankOwned,
            isGovernmentOwned,
            daysOnMarket,
            sortBy = '-listingInfo.listingDate',
            limit = 50,
            page = 1
        } = req.query;

        // Build query
        const query = { isActive: true };

        if (propertyType) query['details.propertyType'] = propertyType;
        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = Number(minPrice);
            if (maxPrice) query.price.$lte = Number(maxPrice);
        }
        if (bedrooms) query['details.bedrooms'] = { $gte: Number(bedrooms) };
        if (bathrooms) query['details.bathrooms'] = { $gte: Number(bathrooms) };
        if (minSqm || maxSqm) {
            query['details.squareMeters'] = {};
            if (minSqm) query['details.squareMeters'].$gte = Number(minSqm);
            if (maxSqm) query['details.squareMeters'].$lte = Number(maxSqm);
        }
        if (neighborhood) query['location.neighborhood'] = neighborhood;
        if (source) query['listingInfo.source'] = source;
        if (isBankOwned === 'true') query['listingInfo.isBankOwned'] = true;
        if (isGovernmentOwned === 'true') query['listingInfo.isGovernmentOwned'] = true;

        // Check cache
        const cacheKey = `properties:${JSON.stringify(query)}:${sortBy}:${page}:${limit}`;
        const cached = await getCachedData(cacheKey);
        if (cached) {
            return res.json(cached);
        }

        // Execute query
        const skip = (Number(page) - 1) * Number(limit);
        const [properties, total] = await Promise.all([
            Property.find(query)
                .sort(sortBy)
                .skip(skip)
                .limit(Number(limit))
                .lean(),
            Property.countDocuments(query)
        ]);

        // Add days on market to each property
        const enrichedProperties = properties.map(prop => {
            const listingDate = new Date(prop.listingInfo.listingDate);
            const daysOnMarket = Math.ceil((new Date() - listingDate) / (1000 * 60 * 60 * 24));
            const pricePerSqm = prop.details.squareMeters ? 
                Math.round(prop.price / prop.details.squareMeters) : 0;

            return {
                ...prop,
                daysOnMarket,
                pricePerSqm
            };
        });

        const result = {
            properties: enrichedProperties,
            pagination: {
                total,
                page: Number(page),
                limit: Number(limit),
                pages: Math.ceil(total / Number(limit))
            }
        };

        // Cache for 1 hour
        await setCachedData(cacheKey, result, 3600);

        res.json(result);
    } catch (error) {
        console.error('Error fetching properties:', error);
        res.status(500).json({ error: 'Failed to fetch properties' });
    }
});

// Get single property by ID
router.get('/:id', async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        if (!property) {
            return res.status(404).json({ error: 'Property not found' });
        }
        res.json(property);
    } catch (error) {
        console.error('Error fetching property:', error);
        res.status(500).json({ error: 'Failed to fetch property' });
    }
});

// Get statistics
router.get('/stats/summary', async (req, res) => {
    try {
        const cacheKey = 'stats:summary';
        const cached = await getCachedData(cacheKey);
        if (cached) return res.json(cached);

        const [
            total,
            bankOwned,
            avgPrice,
            newListings
        ] = await Promise.all([
            Property.countDocuments({ isActive: true }),
            Property.countDocuments({ 'listingInfo.isBankOwned': true, isActive: true }),
            Property.aggregate([
                { $match: { isActive: true } },
                { $group: { _id: null, avg: { $avg: '$price' } } }
            ]),
            Property.countDocuments({
                isActive: true,
                'listingInfo.listingDate': {
                    $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
                }
            })
        ]);

        const stats = {
            totalProperties: total,
            bankOwnedCount: bankOwned,
            bankOwnedPercentage: total > 0 ? ((bankOwned / total) * 100).toFixed(1) : 0,
            averagePrice: avgPrice[0]?.avg ? Math.round(avgPrice[0].avg) : 0,
            newListingsLast7Days: newListings
        };

        await setCachedData(cacheKey, stats, 1800); // 30 min cache
        res.json(stats);
    } catch (error) {
        console.error('Error fetching stats:', error);
        res.status(500).json({ error: 'Failed to fetch statistics' });
    }
});

// Get properties by neighborhood
router.get('/by-neighborhood/:neighborhood', async (req, res) => {
    try {
        const properties = await Property.find({
            'location.neighborhood': req.params.neighborhood,
            isActive: true
        })
        .sort('-listingInfo.listingDate')
        .limit(50);

        res.json(properties);
    } catch (error) {
        console.error('Error fetching neighborhood properties:', error);
        res.status(500).json({ error: 'Failed to fetch properties' });
    }
});

module.exports = router;
