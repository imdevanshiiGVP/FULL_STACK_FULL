import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import mongoMovies from './routes/movies.js';
import arrayMovies from './routes/movies.array.js';
// MongoDB is used when configured; otherwise the app stays runnable in array mode.
// To force either practical, change this selection to mongoMovies or arrayMovies.
const useMongo = Boolean(process.env.MONGO_URI);
const movieRoutes = useMongo ? mongoMovies : arrayMovies;

const app=express();
app.use(cors());
app.use(express.json());
app.get('/',(_req,res)=>res.send('CineVerse API running'));
app.get('/about',(_req,res)=>res.send('CineVerse is a theatre for stories worth seeing and moments worth sharing.'));
app.get('/api/health',(_req,res)=>res.json({status:'ok'}));
app.use('/api/movies',movieRoutes);
app.use((error,_req,res,_next)=>res.status(400).json({message:error.message||'Bad request'}));

const port=process.env.PORT||5001;
async function start(){
  try {
    if(useMongo){await mongoose.connect(process.env.MONGO_URI||"mongodb://127.0.0.1:27017/cineverse"
);console.log('Connected to MongoDB');}
    else console.log('MONGO_URI not set; using temporary in-memory movie data.');
    const server = app.listen(port,()=>console.log(`CineVerse API listening at http://localhost:${port}`));
    // Give a clear instruction if another server already owns the configured port.
    server.on('error',error=>{
      if(error.code==='EADDRINUSE'){
        console.error(`Port ${port} is already in use. Stop the other server, or choose another PORT in server/.env and match VITE_API_URL in client/.env.`);
        mongoose.disconnect().finally(()=>process.exit(1));
      }else{
        console.error('Server failed to listen:',error.message);
        mongoose.disconnect().finally(()=>process.exit(1));
      }
    });
  } catch(error){console.error('Server startup failed:',error.message);process.exit(1);}
}
start();
