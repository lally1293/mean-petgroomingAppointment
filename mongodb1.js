const mongoose=require('mongoose');
async function connectDB(){
try{
await mongoose.connect('mongodb://localhost:27017/CSM_A');
console.log('Successfully connected to MongoDB');
}catch(err){
console.error('Failed to connect to MongoDB:',err);
}
}
connectDB();