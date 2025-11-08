const { MongoClient } = require("mongodb");

const uri = "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);

async function run() {
  try {
    // Connect to MongoDB
    await client.connect();
    console.log("Connected to MongoDB");

    // Specify the database and collection

    const db = client.db("university00");
    const students = db.collection("students");

    // Delete all existing students first

    await students.deleteMany({});
    console.log("Deleted all existing students");


    //  Insert one student

    const result1 = await students.insertOne({
      name: "aweys xusen jimcaale",
      department: "Computer Science",
      age: 32,
      year: 2
    });
    console.log("Inserted one student with id:", result1.insertedId);

    
    //  Insert many students
    
    const result2 = await students.insertMany([
      { name: "xasan kaafi", department: "computer", age: 32, year: 1 },
      { name: "geedi raage", department: "history", age: 60, year: 3 },
      { name: "kaltuumo maraay", department: "python", age: 70, year: 2 },
      { name: "kalaf cali", department: "java", age: 80, year: 4 },
      { name: "kutubeey baaloow", department: "account", age: 90, year: 2 }
    ]);
    console.log("Inserted many students with ids:", result2.insertedIds);

   
    // Read all students
   
    const allStudents = await students.find({}).toArray();
    console.log("All students:", allStudents);


  } catch (err) {
    console.error("Error:", err);
  } finally {
    await client.close();
    console.log("Connection closed");
  }
}

// Run the function
run();