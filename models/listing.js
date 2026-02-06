const mongoose=require("mongoose");

const listingschema=mongoose.Schema({
  title:{
    type:String,
    require:true,
  },
  description:{
    type:String,
  },
  image: {
    filename: {
      type: String,
      default: 'listingimage'
    },
    url: {
      type: String,
      default: 'https://share.google/R5isw4hD5tUhzXH0v',
      // The set function now applies specifically to the URL field
      set: (v) => v === '' ? "https://share.google/R5isw4hD5tUhzXH0v" : v,
    }
  },
  price:{
    type:Number,
    min :[1,"pls enter a valid price"]
  },
  location:{
    type:String,
    require:true
  },
  country:{
    type:String,
    require:true
  }

})
const Listing = mongoose.model("Listing",listingschema);
module.exports = Listing;