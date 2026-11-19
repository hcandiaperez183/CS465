const Mongoose = require('./db');
const Trip = require('./travlr');
const fs = require('fs');
const path = require('path');

const trips = JSON.parse(
    fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'trips.json'), 'utf8')
);

const seedDB = async () => {
    await Trip.deleteMany({});
    await Trip.insertMany(trips);
};

seedDB()
    .then(async () => {
        console.log(`Seeded ${trips.length} trips`);
        await Mongoose.connection.close();
        process.exit(0);
    })
    .catch(async (err) => {
        console.error('Seeding failed:', err.message);
        await Mongoose.connection.close();
        process.exit(1);
    });