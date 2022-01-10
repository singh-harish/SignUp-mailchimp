const express = require("express");
const bodyParser= require("body-parser");
const request= require("request");
const https= require("https");

var app= express();
app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended: true}));



// App get and post requests from home route "/"
app.get("/", function(req, res) {
  res.sendFile(__dirname + "/signup.html");
});

app.post("/", function(req, res) {
  const fName= req.body.fname;
  const lName= req.body.lname;
  const eMail= req.body.email;

  // data field into json format
  const data = {
    members: [
      {
        email_address: eMail,
        status: "subscribed",
        merge_fields: {
          FNAME: fName,
          LNAME: lName
        }
      }
    ]
  };

  const jsonData= JSON.stringify(data);

  // sending data to mailchimp api
  const url = "https://us20.api.mailchimp.com/3.0/lists/dd7d37056c";
  const options = {
    method: "POST",
    auth: "capla:8c74582e4651c6f66adf82483760d9d9-us20"
  }
  const request= https.request(url, options, function(response){

    if(response.statusCode === 200){
      res.sendFile(__dirname + "/success.html");
    }else {
      res.sendFile(__dirname + "/failure.html");
    }

    response.on("data", function(data){
      console.log(JSON.parse(data));
    })
  });

  request.write(jsonData);
  request.end();
});

app.post("/failure", function(req, res){
  res.redirect("/");
});


// server port at 3000 intialization
app.listen(process.env.PORT || 3000, function(){
  console.log("Server is running at Port: 3000");
});
