const express=require("express");
const cors=require("cors");
const mysql2=require("mysql2");
require("dotenv").config();

const PORT=process.env.PORT;

const app=express();
app.use(cors());
app.use(express.json());

const con=mysql2.createConnection({
	user:process.env.UNAME,
	password:process.env.PASSWORD,
	host:process.env.HOST,
	database:process.env.DATABASE,
	ssl:false,
	allowPublicKeyRetrieval:true
});

app.post("/save",(req,res)=>{
	let name=req.body.name;
	let choice=req.body.choice;
	let dt=new Date().toString();

	let sql="insert into student(name,choice,dt) values(?,?,?)";
	let data=[name,choice,dt];

	con.execute(sql,data,(error,response)=>{
		if(error)
			res.send(error);
		else
			res.send(response);
	});
});

app.get("/view",(req,res)=>{
	let sql="select name,choice from student";

	con.execute(sql,(error,response)=>{
		if(error)
			res.send(error);
		else
			res.send(response);
	});
});

app.listen(PORT,()=>{
	console.log("ready @9001");
});