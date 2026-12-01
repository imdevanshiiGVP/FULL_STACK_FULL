import 'dotenv/config';
import mongoose from 'mongoose';
import Movie from './models/Movie.js';
const samples=[
 {title:'The Last Light',genre:'Drama',language:'English',duration:124,rating:8.7,releaseDate:'2026-10-18',posterUrl:'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=700&q=80',showTimes:['6:30 PM','9:15 PM'],ticketPrice:14},
 {title:'Neon Horizon',genre:'Sci-Fi',language:'English',duration:116,rating:8.2,releaseDate:'2026-11-02',posterUrl:'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=700&q=80',showTimes:['5:45 PM','8:30 PM'],ticketPrice:13},
 {title:'A Little Elsewhere',genre:'Romance',language:'French',duration:102,rating:7.9,releaseDate:'2026-09-21',posterUrl:'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=700&q=80',showTimes:['7:00 PM','9:40 PM'],ticketPrice:12},
 {title:'Paper Kingdom',genre:'Adventure',language:'English',duration:131,rating:8.4,releaseDate:'2026-08-14',posterUrl:'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=700&q=80',showTimes:['4:30 PM','7:30 PM'],ticketPrice:15},
 {title:'Midnight in June',genre:'Mystery',language:'Spanish',duration:109,rating:7.6,releaseDate:'2026-07-06',posterUrl:'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=700&q=80',showTimes:['6:00 PM','8:45 PM'],ticketPrice:12},
 {title:'A Brighter Day',genre:'Comedy',language:'English',duration:98,rating:7.8,releaseDate:'2026-06-12',posterUrl:'https://images.unsplash.com/photo-1514306191717-452ec28c7814?auto=format&fit=crop&w=700&q=80',showTimes:['5:15 PM','7:45 PM'],ticketPrice:11},
];
try{if(!process.env.MONGO_URI)throw new Error('Set MONGO_URI in server/.env first.');await mongoose.connect(process.env.MONGO_URI);await Movie.deleteMany({});await Movie.insertMany(samples);console.log(`Inserted ${samples.length} sample movies.`);}catch(error){console.error(error.message);process.exitCode=1;}finally{await mongoose.disconnect();}
