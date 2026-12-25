const mongoose = require('mongoose');

//help js file to connect with test database (by default)
//mongoose.connect("mongodb://127.0.0.1:27017/test");

//promises for connection
main()
    .then(() => {
        console.log("connection successful");
    })
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/test');
}