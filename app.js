const express = require("express");
const bodyParser= require("body-parser");
const request= require("request");

var app= express();
app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended: true}));

app.get("/", function(req, res) {
  res.sendFile(__dirname + "/signup.html");
});

app.post("/", function(req, res) {
  var fName= req.body.fname;
  var lName= req.body.lname;
  var eMail= req.body.email;

  console.log(fName + lName + eMail);
})

app.listen(3000, function(){
  console.log("Server is running at Port: 3000");
});
