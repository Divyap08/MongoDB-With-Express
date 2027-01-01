const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");

// Import Chat model from the models folder to use it in this file
const Chat = require("./models/chat.js");

// Import method-override package to use PUT and DELETE methods in HTML forms
const methodOverride = require("method-override");

// Tell Express where our EJS files (views folder) are stored
app.set("views", path.join(__dirname,"views"));

// Tell Express to use EJS as the template engin
app.set("view engine","ejs");

// To link css file
app.use(express.static(path.join(__dirname,"public")));

//to parse data which we got from request body (form)
app.use(express.urlencoded({ extended:true }));

// Allow forms to send PUT and DELETE requests using the _method query parameter
app.use(methodOverride("_method"));

//----FOR BACKEND 7 
//Requiring ExpressError class
const ExpressError = require("./ExpressError.js");

//mongoose connection establish
main()
 .then(() => {
    console.log("connenction successful");
})
 .catch(err => console.log(err));

// async function main() {
//   await mongoose.connect("mongodb://127.0.0.1:27017/whatsup");
// }

//----FOR BACKEND 7 - Handling Async Errors (we are creating another ) 
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/fakewhatsapp");
}


//1-Index Route
app.get("/chats", asyncWrap(async (req,res,next) => {

        let chats = await Chat.find();
        res.render("index.ejs", {chats});

})  );

//2.1-New Route
app.get("/chats/new", (req,res) => {

    //Error throw 
    // throw new ExpressError(404,"Page Not Found!");

  res.render("new.ejs");
});

//2.2-Create Route
app.post("/chats", asyncWrap(async (req, res, next) => {
    
   let { from, to, msg } = req.body;

   //object creation
   let newChat = new Chat({
    from: from,
    to: to,
    msg: msg,
    created_at: new Date(),
   });

   //save whatever that we create
   await newChat.save();

   res.redirect("/chats");

})  );

// Create a new chat document using Chat model
// let chat1 = new Chat({
//     from: "Sanika",
//     to: "Divya",
//     msg: "Send me notes",
//     created_at: new Date()
// });
// // Save the chat document in MongoDB
// chat1.save()
//  .then( (res) => {
//     console.log(res); // Display saved document if successful
//  })
//  .catch( (err) => {
//     console.log(err);  // Display error if saving fails
//  });


//\\---- wrapAsync function -----//\\

function asyncWrap(fn) {
   return function (req, res, next) {
     fn(req, res, next).catch((err) => next(err));
   };
}


////----FOR BACKEND 7 - Handling Async Errors

//Show Route
app.get("/chats/:id", asyncWrap(async (req,res, next) => {

       let { id } = req.params;
       let chat = await Chat.findById(id);

       //Handling Async Errors using Err Handler
       if(!chat){
          next(new ExpressError(505,"Chat not Found or Deleted!!!"));
        }

       res.render("edit.ejs", { chat });
    
}) );

////----

//3-Edit Route
app.get("/chats/:id/edit", asyncWrap(async (req,res,next) => {

        let { id } = req.params;
        let chat = await Chat.findById(id);
        res.render("edit.ejs", { chat });
    
})  );

//3.2-Update Route
app.put("/chats/:id", asyncWrap(async (req,res) => {

        let { id } = req.params;
        let { msg:newMsg } = req.body;
        console.log(newMsg);
        let newChat = await Chat.findByIdAndUpdate(
          id,
          {msg:newMsg},
          {runValidators:true, returnDocument: 'after'}
          );
    
        console.log(newChat);
        res.redirect("/chats");

 } )  );


//4-Destroy route
app.delete("/chats/:id", asyncWrap(async (req,res,next) => {
        let { id } = req.params;
        let chatDelete = await Chat.findByIdAndDelete(id);
        console.log(chatDelete);
        res.redirect("/chats");
    
 } )  );

//Root route creating
app.get("/", (req,res) => {
    res.send("Root is working");
});


//\\ ---- Mongoose Error Handling middleware ---- //\\

//function for validation err
const handleValidationErr = (err) => {
    console.log("This was a validation error. Please follow rules!");
    console.dir(err.message);
    return err;
}


app.use((err, req, res, next) => {
    console.log(err.name);

    //for validation err
    if(err.name === "ValidationError"){
        err = handleValidationErr(err);
    }

    next(err);
});


////----FOR BACKEND 7

//Error Handlng middleware
app.use((err, req, res, next) => {
    let { status=500, message="Some Error occured!!!"} = err;
    res.status(status).send(message);
});
////----


//server setup
app.listen(8080, () => {
    console.log("server is listening on port 8080");
});