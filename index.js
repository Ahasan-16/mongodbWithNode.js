const { MongoClient } = require("mongodb");
const {config} = require("dotenv");
require("dotenv").config();

const URL = process.env.MONGODB_URI;
const client = new MongoClient(URL, { useUnifiedTopology: true });
async function connectDB() {
    await client.connect();
    console.log("✅ Connected to MongoDB Atlas");
    return client.db("school").collection("student");
}

// 🔹 Insert One Document
async function insertStudent(student) {
    const collection = await connectDB();
    const result = await collection.insertOne(student);
    console.log("📌 Inserted document ID:", result.insertedId);
}

// 🔹 Read All Documents
async function getStudents() {
    const collection = await connectDB();
    const students = await collection.find().toArray();
    console.log("📖 All Students:", students);
}

// 🔹 Update One Document
async function updateStudent(filter, updateData) {
    const collection = await connectDB();
    const result = await collection.updateOne(filter, { $set: updateData });
    console.log("✏️ Updated Count:", result.modifiedCount);
}

// 🔹 Delete One Document
async function deleteStudent(filter) {
    const collection = await connectDB();
    const result = await collection.deleteOne(filter);
    console.log("🗑️ Deleted Count:", result.deletedCount);
}

// 🔹 Main Function
async function run() {
    try {
        await insertStudent({ name: "Ahasan", roll: 101 });
        await insertStudent({ name: "Rahim", roll: 102 });

        await getStudents();

        await updateStudent({ roll: 101 }, { name: "Ahasan Updated" });

        await deleteStudent({ roll: 102 });

        await getStudents();
    } catch (err) {
        console.error("❌ Error:", err);
    } finally {
        await client.close();
        console.log("🔌 Connection Closed");
    }
}

run();