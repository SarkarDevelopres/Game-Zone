const mongoose = require('mongoose');

const promoCodeSchema = new mongoose.Schema({
    code: { type: String, required: true },
    description: { type: String, default: '' },
    coins: { type: Number, required: true },
    isActive: { type: Boolean, default: true },
    expiresAt: { type: Date, default: null }
});

const arenaSchema = new mongoose.Schema({
    name: { type: String, required: true },
    entryFee: { type: Number, required: true },
    rewardDistribution: {
        type: Map,
        of: { type: Number }  // e.g., { '2player': 80, '4player': 200 }
    },
    minPlayers: { type: Number, default: 2 },
    maxPlayers: { type: Number, default: 4 },
    isActive: { type: Boolean, default: true }
}, { _id: false });


const gameSchema = new mongoose.Schema({
    arenas: [arenaSchema]
}, { _id: false });

const ConfigSchema = new mongoose.Schema(
    {
        _id: {
            type: String,
            default: 'globalConfig'  // Hardcoded single document
        },
        coinConversion: {
            inrToCoins: { type: Number, required: true },
            coinsToInr: { type: Number, required: true }
        },
        referralUser: {
            coinsForReferrer: { type: Number, default: 0 },
            coinsForInvitee: { type: Number, default: 0 }
        },
        referralEmployee: {
            coinsForInvitee: { type: Number, default: 0 }
        },
        bonus: {
            firstRechargeBonusPercent: { type: Number, default: 0 },
            dailyLoginBonus: {
                type: [Number],
                validate: {
                    validator: (arr) => arr.length === 7,
                    message: 'dailyLoginBonus must have 7 values'
                }
            },
            promoCodes: [promoCodeSchema]
        },
        withdrawal: {
            minCoinsToWithdraw: { type: Number, default: 0 },
            maxPerDay: { type: Number, default: 0 },
            cooldownHours: { type: Number, default: 24 }
        },
        gameSettings: {
            type: Map,
            of: gameSchema
        },
        maintenance: {
            isUnderMaintenance: { type: Boolean, default: false },
            maintenanceMessage: { type: String, default: '' }
        },
        lastUpdated: { type: Date, default: Date.now }
    },
    { timestamps: true });

module.exports = mongoose.model('Config', ConfigSchema);