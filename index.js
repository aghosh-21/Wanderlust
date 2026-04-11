const express = require("express");
const app = express();
const port = "8080";
const mongoose = require('mongoose');
const Listing = require("./models/listing");
const path = require('path');
const { log } = require("console");
const methodoverride = require("method-override"); //for sending from put request
const ejsMate = require("ejs-mate");
const wrapasync = require("./utils/warpasync");
const ExpressError = require("./utils/ExpressError");


main().then(() => { console.log("connected to db"); })
  .catch(err => { console.log(err); });

async function main() {
  mongoose.connect('mongodb://127.0.0.1:27017/wander')
}

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(methodoverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

app.get('/', (req, res) => {
  res.send("hi i am root")
})

app.get('/listings',wrapasync( async (req, res) => {
  const alllistings = await Listing.find({}).then(res => {
    // console.log(res);
    return res;
  })

  res.render('../views/listing/index', { alllistings });
}))

app.get('/listings/new', (req, res) => {
  res.render('../views/listing/new')
})

app.get('/listings/:id',wrapasync (async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  console.log(listing);
  res.render('../views/listing/show', { listing });
}))

//create route 

app.post('/listings', wrapasync(async (req, res, next) => {
   if(!req.body.listing){
    throw new ExpressError(400,"Send valid data for listings");
   }
  const newlisting = new Listing(req.body.listing);
  await newlisting.save();
  res.redirect('/listings');

}))


//edit route

app.get('/listings/:id/edit',wrapasync ( async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("../views/listing/edit", { listing })
}))

//update route 

app.put('/listings/:id',wrapasync ( async (req, res) => {
  let { id } = req.params;

  await Listing.findByIdAndUpdate(id, { ...req.body.listing });
  console.log({ ...req.body.listing })
  res.redirect(`/listings/${id}`);
}))

//delete route

app.delete('/listings/:id',wrapasync( async (req, res) => {
  let { id } = req.params;
  const dltlisting = await Listing.findByIdAndDelete(id);
  console.log(dltlisting);
  res.redirect('/listings');
}))

// app.get('/testListing',async (req,res)=>{
//   let samplelisting=new Listing(
//     {samplelisting}
//   );
//   await samplelisting.save();
//   console.log("sample saved in db");
//   res.send("successfully saved");
// })

 app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});

app.use((err, req, res, next) => {
  let {statusCode=500,message="something worng"}=err;
  res.status(statusCode).render("error.ejs",{message});
})

app.listen(port, () => {
  console.log("port is listing");
})