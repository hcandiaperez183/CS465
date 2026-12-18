const mongoose = require('mongoose');
require('../models/travlr');
const Model = mongoose.model('trips');

// GET /api/trips - returns all trips
const tripsList = async (req, res) => {
    try {
        const q = await Model.find({}).exec();
        if (!q || q.length === 0) return res.status(404).json({ message: 'No trips found' });
        return res.status(200).json(q);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

// GET /api/trips/:tripCode - returns one trip
const tripsFindByCode = async (req, res) => {
    try {
        const q = await Model.find({ code: req.params.tripCode }).exec();
        if (!q || q.length === 0) return res.status(404).json({ message: 'Trip not found' });
        return res.status(200).json(q);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

// POST /api/trips - adds a new trip
const tripsAddTrip = async (req, res) => {
    try {
        const newTrip = new Model({
            code: req.body.code,
            name: req.body.name,
            length: req.body.length,
            start: req.body.start,
            resort: req.body.resort,
            perPerson: req.body.perPerson,
            image: req.body.image,
            description: req.body.description
        });
        const q = await newTrip.save();
        return res.status(201).json(q);
    } catch (err) {
        return res.status(400).json({ message: err.message });
    }
};

// PUT /api/trips/:tripCode - updates a trip
const tripsUpdateTrip = async (req, res) => {
    try {
        const q = await Model.findOneAndUpdate(
            { code: req.params.tripCode },
            {
                code: req.body.code,
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description
            },
            { returnDocument: 'after', runValidators: true }
        ).exec();
        if (!q) return res.status(404).json({ message: 'Trip not found' });
        return res.status(200).json(q);
    } catch (err) {
        return res.status(400).json({ message: err.message });
    }
};

// DELETE /api/trips/:tripCode - removes a trip
const tripsDeleteTrip = async (req, res) => {
    try {
        const q = await Model.findOneAndDelete({ code: req.params.tripCode }).exec();
        if (!q) return res.status(404).json({ message: 'Trip not found' });
        return res.status(200).json(q);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};




module.exports = { tripsList, tripsFindByCode, tripsAddTrip, tripsUpdateTrip, tripsDeleteTrip };