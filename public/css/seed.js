const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Course = require("./models/Course");

mongoose.connect("mongodb://127.0.0.1:27017/studentreg")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

async function seed() {
    await User.deleteMany({});
    await Course.deleteMany({});

    const password = await bcrypt.hash("12345", 10);
    
    await User.create({
        username: "student1",
        password: password
    });

    await Course.insertMany([
        { code: "CS101", title: "Intro to Programming" },
        { code: "CS102", title: "Data Structures" },
        { code: "CS103", title: "Computer Networks" }
    ]);

    console.log("Seeding done!");
    mongoose.connection.close();
}

seed();
