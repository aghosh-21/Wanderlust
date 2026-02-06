const mongoose=require('mongoose');
const initdata=require('./data.js');
const Listing=require('../models/listing.js');

main().then(()=>{console.log("connected to db");})
.catch(err=>{console.log(err);});

async function main() {
    mongoose.connect('mongodb://127.0.0.1:27017/wander')
}

const initDB=async ()=>{
   await Listing.deleteMany({});
   await Listing.insertMany(initdata.data);
   console.log("data was initialize");
     
}
initDB()