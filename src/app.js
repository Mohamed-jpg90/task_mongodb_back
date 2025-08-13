  const mongodb =require("mongodb")
  const mongoClient= mongodb.MongoClient
  const connectionURL = 'mongodb://127.0.0.1:27017'
  const dbName = 'task4'

  mongoClient.connect(connectionURL,(error,res) =>{

if(error){
    console.log("there is and error")
}
console.log("allperfect")
const db = res.db(dbName)

///////////1///////////

db.collection('user1').insertOne(
  {
    name: "mohamed",
    age: 20
  },
  (error, res1) => {
    if (error) {
      console.log("There is a problem with insertOne");
      return;
    }
    console.log("Inserted ID:", res1.insertedId);
  }
);

///////////////2//////////////

db.collection('user1').insertMany(
  [
    { name: "Mohamed Ali", age: 27 },
    { name: "Sara Ibrahim", age: 27 },
    { name: "Ahmed Hassan", age: 27 },
    { name: "Fatma Khaled", age: 27 },
    { name: "Omar Youssef", age: 27 },
    { name: "Layla Mahmoud", age: 20 },
    { name: "Khaled Mostafa", age: 22 },
    { name: "Nour Adel", age: 25 },
    { name: "Hassan Gamal", age: 30 },
    { name: "Yasmin Tarek", age: 35 }
  ],
  (error, res) => {
    if (error) {
      console.log("Error inserting documents:", error);
      return;
    }
    console.log(`${res.insertedCount} documents were inserted`);
    console.log("Inserted IDs:", res.insertedIds);
  }
);

//////3,4 //////////
db.collection('user1').find({age:27}).limit(3).toArray((error,user)=> {

    if(error){
        console.log("there is an error on finding people ")
    }
    console.log(user)
}  )


//////////5,,6///////////////////////////////
db.collection('user1').find({}).limit(4).toArray((error,data) => {
    if(error){
        console.log("can't find data")
    }

    const dc = data.map(d=>d._id)


    db.collection('user1').updateMany({_id:{ $in: dc}},{
        $set :{name: "hallow "},
        $inc : {age : 1} 
    }).then((data1) => console.log(data1.modifiedCount))

 .catch((error)=> console.log("there is an error "))

})

////////////////////////////////7////////////////

  db.collection('user1').updateMany({},{
    $inc:{age:10}
 
  }).then((data1)=>console.log(data1.modifiedCount))
  .catch((error)=> console.log("there is an error "))



///////////////////////8,,9///////
db.collection('user1').deleteMany({ age: 41 })
  .then((result) => {
    console.log(`${result.deletedCount} `);
  })
  .catch((error) => {
    console.log("There was an error deleting documents");
  });









   } )