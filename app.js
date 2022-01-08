const express = require("express");
const bodyParser= require("body-parser");
const request= require("request");

var app= express();

app.get("/", function(req, res) {
  res.sendFile(__dirname + "/signup.html");
})

app.listen(3000, function(){
  console.log("Server is running at Port: 3000");
});
