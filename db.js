const { use } = require("react");

const mongoose = required("mongoose");
const connectionString = 'mongodb://localhost:27017/blogDB';
mongoose.connect (connectionString,{
    useNewUrlParser: true,
    useUnifiedTopology: true    
})
.then(() => {
    console.log("Connected to MongoDB");
})
.catch((err) => {
    console.error("Error connecting to MongoDB", err);
});