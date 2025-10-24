const mongoose = require('mongoose');

const PropertySchema = new mongoose.Schema({
    externalId: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    title: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        index: true
    },
    priceHistory: [{
        price: Number,
        date: { type: Date, default: Date.now }
    }],
    location: {
        address: String,
        neighborhood: {
            type: String,
            index: true
        },
        city: {
            type: String,
            default: 'Barcelona'
        },
        coordinates: {
            lat: Number,
            lng: Number
        }
    },
    details: {
        propertyType: {
            type: String,
            enum: ['Apartment', 'House', 'Penthouse', 'Duplex', 'Studio', 'Loft'],
            index: true
        },
        bedrooms: {
            type: Number,
            index: true
        },
        bathrooms: Number,
        squareMeters: Number,
        floor: String,
        hasElevator: Boolean,
        hasParking: Boolean,
        hasTerrace: Boolean
    },
    listingInfo: {
        listingDate: {
            type: Date,
            default: Date.now,
            index: true
        },
        source: {
            type: String,
            enum: ['Idealista', 'Fotocasa', 'Habitaclia'],
            required: true,
            index: true
        },
        url: String,
        isBankOwned: {
            type: Boolean,
            default: false,
            index: true
        },
        bankName: String,
        isGovernmentOwned: {
            type: Boolean,
            default: false
        }
    },
    images: [String],
    description: String,
    features: [String],
    scrapedAt: {
        type: Date,
        default: Date.now
    },
    isActive: {
        type: Boolean,
        default: true,
        index: true
    }
}, {
    timestamps: true
});

// Virtual for days on market
PropertySchema.virtual('daysOnMarket').get(function() {
    if (!this.listingInfo.listingDate) return 0;
    const diffTime = Math.abs(new Date() - this.listingInfo.listingDate);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
});

// Virtual for price per square meter
PropertySchema.virtual('pricePerSqm').get(function() {
    if (!this.details.squareMeters || this.details.squareMeters === 0) return 0;
    return Math.round(this.price / this.details.squareMeters);
});

// Ensure virtuals are included in JSON
PropertySchema.set('toJSON', { virtuals: true });
PropertySchema.set('toObject', { virtuals: true });

// Indexes for common queries
PropertySchema.index({ price: 1, 'details.bedrooms': 1 });
PropertySchema.index({ 'location.neighborhood': 1, price: 1 });
PropertySchema.index({ 'listingInfo.listingDate': -1 });

module.exports = mongoose.model('Property', PropertySchema);
