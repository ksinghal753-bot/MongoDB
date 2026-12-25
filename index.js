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

//Defining the schema 
const userSchema = new mongoose.Schema ({
    name: String,
    email: String,
    age: Number,
});

//creating document using Model class
const User = mongoose.model("User", userSchema);

//Inserting data 
/*const user1 = new User({ 
    name: "Adam", 
    email: "adam@yahoo.in", 
    age: 48 
});
const user2 = new User({ 
    name: "Eve", 
    email: "eve@yahoo.in", 
    age: 48 
});

//saving the data in database
user1.save();

user2.save().then(res => {
    console.log(res);
}).catch(err => {
    console.log(err);
});
*/

//Inserting multiple data
/*
User.insertMany([
    {name: "Tony", email: "tony@gmail.com", age: 50},
    {name: "Peter", email: "peter@gmail.com", age: 30},
    {name: "Bruce", email: "bruce@gmail.com", age: 47},
]).then(res => {
    console.log(res);
});
*/

//FIND operation
/*
User.find({ age: { $gt: 47 } })
    .then((res) => {
        console.log(res);
    })
    .catch(err => {
        console.log(err);
    });
*/

//UPDATE data
/*
User.updateOne( { name: "Bruce" }, { age: 49 })
    .then((res) => {
    console.log(res);
    })
    .catch(err => {
        console.log(err);
    });
*/

//UPDATE Many
/*
User.updateMany( { age: {$gt: 48 }}, { age: 55 })
    .then((res) => {
        console.log(res);
    })
    .catch(err => {
        console.log(err);
    });
*/

/*
User.findOneAndUpdate({ name: "Bruce" }, { age: 35 }, { new: true }) //"new" returns modified document
    .then((res) => {
        console.log(res);
    })
    .catch(err => {
        console.log(err);
    });
*/

//DELETE Operation
/*
User.deleteOne({ name: "Bruce" })
    .then((res) => {
        console.log(res);
    })
    .catch(err => {
        console.log(err);
    });

User.deleteMany({ age: 48 })
    .then((res) => {
        console.log(res);
    })
    .catch(err => {
        console.log(err);
    });

User.findByIdAndDelete("6b2ebaad9b006083c8e87885")
    .then((res) => {
        console.log(res);
    })
    .catch(err => {
        console.log(err);
    });
*/

