const mongoose = require('mongoose');

//help js file to connect with test database (by default)
mongoose.connect("mongodb://127.0.0.1:27017/amazon");

//promises for connection
main()
    .then(() => {
        console.log("connection successful");
    })
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/amazon');
}

//Schema Validations
//Defining the schema
const bookSchema = mongoose.Schema({
    title: {
        type: String,
        required: true,  //NOT NULL
        maxLength: 20,
    },
    author: {
        type: String,
    },
    price: {
        type: Number,
        min: [1, "Price is too low for Amazon selling"],
    },
    discount: {
        type: Number,
        default: 0,
    },
    category: {
        type: String,
        enum: ["fiction", "non-fiction"],
    },
    genre: [String]
});

//Forming collection
const Book = mongoose.model("Book", bookSchema);

//Inserting data
/*
let book1 = new Book({
    title: "Mathematics XII",
    author: "RD Sharma",
    price: 1200,
});

//saving book
book1.save()
    .then((res) => {
        console.log(res);
    })
    .catch(err => {
        console.log(err);
    });

let book2 = new Book({
    title: "Gone Girl",
    price: "299",
});

book2.save()
    .then((res) => {
        console.log(res);
    })
    .catch(err => {
        console.log(err);
    });


Book.findByIdAndUpdate("6b2ec6b824160f129bc3bc0b", { price: 500 }, { runValidators: true })
    .then((res) => {
        console.log(res);
    })
    .catch(err => {
        console.log(err.errors);
    });
*/
