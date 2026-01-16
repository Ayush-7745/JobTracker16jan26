const express = require("express");
const cors = require("cors");
const { MongoClient , ObjectId } = require("mongodb");

const app = express();
app.use(cors());
app.use(express.json());

const url = "mongodb+srv://thakurayushmadhukar139_db_user:UxICqklx1Pax4RTQ@cluster0.e2aadgz.mongodb.net/?appName=Cluster0";
const dbName = "job_tracker_db";

// add new job 

app.post( "/aj" , (req , res)=>{
	const con = new MongoClient(url);
	const db = con.db(dbName);
	const coll = db.collection("jobs");
	const doc ={ 
		"company":req.body.company,
		"role":req.body.role,
		"status":req.body.status,
		"date":req.body.date,
		};
	 coll.insertOne(doc)
		.then(response=>{
			res.send(response);
		})
		.catch(err=>{
			res.status(500).send(err);
		});
	});
// Get job
app.get("/gj", (req, res)=>{
	const con = new MongoClient(url);
	const db = con.db(dbName);
	const coll = db.collection("jobs");
	coll.find().toArray()
	.then(response=>{
		res.send(response);
		})
	.catch( err=>{
		res.status(500).send(err);
	});
});

app.delete("/dj" , (req , res)=>{
	const con = new MongoClient(url);
	const db = con.db(dbName);
	const coll = db.collection("jobs");
	const doc = { "_id": new ObjectId(req.body._id) };
	coll.deleteOne(doc)
	.then(result=>res.send(result))
	.catch(err => res.status(500).send(err));
	});
app.listen(9000 , () =>{ console.log("server ready @ 9000"); });