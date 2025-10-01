const mongoose = require('mongoose');
const cities = require('./cities');
const {places, descriptors} = require('./seedHelpers');
const Campground = require('../models/campground');
const campground = require('../models/campground');

mongoose.connect('mongodb://127.0.0.1:27017/yelp-camp');

const db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error:"));
db.once("open", () => {
    console.log("Database connected");
});

const sample = (array) => array[Math.floor(Math.random() * array.length)];

const seedDB = async () => {
    await Campground.deleteMany({});
    for(let i = 0; i < 300; i++){
        const random1000 = Math.floor(Math.random() * 1000);
        const price = Math.floor(Math.random() * 20) + 10;
        const camp = new Campground({
            author: '65f208c1291e203c52f06306',
            location: `${cities[random1000].city}, ${cities[random1000].state}`,
            title: `${sample(descriptors)} ${sample(places)}`,
            description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ab, dignissimos. Harum deleniti iure officiis beatae tempore exercitationem? Esse obcaecati voluptas itaque reprehenderit saepe eos quod expedita, recusandae maxime, ut consequatur. Commodi eum harum perferendis? Molestiae dolores nisi culpa consequuntur, quos numquam nulla consequatur laudantium, excepturi impedit sunt saepe nesciunt minus maiores incidunt cumque laboriosam nostrum! Iusto dicta quidem adipisci voluptatem?',
            price,
            geometry: {
                type: "Point",
                coordinates: [cities[random1000].longitude, cities[random1000].latitude]
            },
            images: [
                {
                  url: 'https://res.cloudinary.com/doofnvidt/image/upload/v1710446611/YelpCamp/defaultCampImg_zqf2ld.jpg',
                  filename: 'YelpCamp/g649psb9ckcvc4zg7k6g',
                }
              ],
        })
        await camp.save();
    }
}

seedDB().then(() => {
    mongoose.connection.close();
});