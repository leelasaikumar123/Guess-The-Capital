import express from "express";
import bodyParser from "body-parser";
import {Client} from "pg";
const app=express();
app.use(bodyParser.urlencoded({extended:true}));
let score=0;
let data=null;
let rand=null;
let sendData=null;
let db=new Client({
    port:5432,
   user:"postgres",
    password:"Leela@123",
    host:"localhost",
    database:"world"
});

db.connect();

app.get("/",async (req,res)=>{
 data =(await db.query("select * from capitals")).rows;
 rand=Math.floor(Math.random()*data.length);
 sendData={
    scoreScored:score,
    countryName:data[rand].country
}
res.render("index.ejs",{sendData1:sendData});
})

app.post("/form",(req,res)=>{
    let city=(req.body.capital).toLowerCase();
    let ogCapital=data[rand].capital.toLowerCase();
    if(city==ogCapital){
        score++;
        res.redirect("/")
    }
    else{
        res.render("score.ejs",{finalScore:score});
    }
})
app.get("/again",(req,res)=>{
    score=0;
    res.redirect("/");
})

app.listen(3000,()=>{console.log("server running at port 3000")});
