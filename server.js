const express = require("express");
const mongoose = require("mongoose");

const app = express();

const PORT = 5000;

/* Middleware */

app.use(express.json());
app.use(express.static("public"));

/* MongoDB Connection */

mongoose.connect(
"mongodb+srv://madhan:123@cluster0.enqu9hr.mongodb.net/portfolioDB?retryWrites=true&w=majority&appName=Cluster0"
)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

/* Schema */

const ContactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String
});

/* Model */

const Contact = mongoose.model("Contact", ContactSchema);

/* API Route */

app.post("/contact", async (req,res)=>{

  try{

    const newContact = new Contact({
      name: req.body.name,
      email: req.body.email,
      message: req.body.message
    });

    await newContact.save();

    res.json({
      message:"Data stored in MongoDB"
    });

  }catch(error){

    console.log(error);

    res.status(500).json({
      message:"Error storing data"
    });

  }

});

/* Server */

app.listen(PORT,()=>{
  console.log(`Server running on port ${PORT}`);
});