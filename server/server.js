require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const User = require('./models/User');
const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio';
mongoose.connect(MONGO_URI, {useNewUrlParser:true,useUnifiedTopology:true})
.then(()=> console.log('MongoDB connected'))
.catch(err=> console.error('MongoDB connection error', err));
async function seed(){
const count = await User.countDocuments();
if(count===0){
await User.create([{name:'Demo User',email:'demo@example.com'}]);
console.log('Seeded demo user');
}
}
app.get('/users', async (req,res)=>{
try{
const users = await User.find().sort({createdAt:-1});
res.json(users);
}catch(err){
console.error(err);
res.status(500).json({error:'Server error'});
}
});
app.post('/users', async (req, res) => {
  try {
    const { name, email } = req.body; // values from request body

    // Create new user document
    const newUser = new User({
      name,
      email,
    });
    await newUser.save();
    res.status(201).json(newUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});


app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));