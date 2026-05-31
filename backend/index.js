import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import chatbotRoutes from './routes/chatbot.route.js';

const app = express();
dotenv.config()

const port =process.env.PORT || 3000;

// database connectivity
mongoose.connect(process.env.URI)
.then(()=>{
    console.log("Connected to database")

}).catch((error)=>{
    console.log(" Error Connected to database",error)
    

}
)

app.get('/', (req, res) => {
  res.send('Hello World!');
});


app.use("/bot/v1/", chatbotRoutes)

app.listen(port, () => {
  console.log(`Server is Running on port ${port}`);
});