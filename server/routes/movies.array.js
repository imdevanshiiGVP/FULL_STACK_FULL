import { Router } from 'express';
import { randomUUID } from 'node:crypto';

// Practical 9: in-memory data is simple for learning, but resets when server stops.
const router = Router();
let movies = [
  { _id:'a101',title:'The Last Light',genre:'Drama',language:'English',duration:124,rating:8.7,releaseDate:'2026-10-18',posterUrl:'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=700&q=80',showTimes:['6:30 PM','9:15 PM'],ticketPrice:14 },
  { _id:'a102',title:'Neon Horizon',genre:'Sci-Fi',language:'English',duration:116,rating:8.2,releaseDate:'2026-11-02',posterUrl:'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=700&q=80',showTimes:['5:45 PM','8:30 PM'],ticketPrice:13 },
];
const invalid = body => !body.title?.trim() || !body.genre?.trim() || !Number.isFinite(Number(body.rating)) || Number(body.rating)<0 || Number(body.rating)>10 || !Number.isFinite(Number(body.duration)) || Number(body.duration)<1 || !Number.isFinite(Number(body.ticketPrice)) || Number(body.ticketPrice)<0;
router.get('/', (_req,res)=>res.json(movies));
router.get('/:id',(req,res)=>{const movie=movies.find(item=>item._id===req.params.id);return movie?res.json(movie):res.status(404).json({message:'Movie not found'});});
router.post('/',(req,res)=>{if(invalid(req.body))return res.status(400).json({message:'Valid title, genre, duration, rating (0–10), and ticketPrice are required'});const movie={...req.body,_id:randomUUID()};movies.push(movie);return res.status(201).json(movie);});
router.put('/:id',(req,res)=>{const index=movies.findIndex(item=>item._id===req.params.id);if(index<0)return res.status(404).json({message:'Movie not found'});if(invalid({...movies[index],...req.body}))return res.status(400).json({message:'Movie details are invalid'});movies[index]={...movies[index],...req.body,_id:req.params.id};return res.json(movies[index]);});
router.delete('/:id',(req,res)=>{const index=movies.findIndex(item=>item._id===req.params.id);if(index<0)return res.status(404).json({message:'Movie not found'});const [deleted]=movies.splice(index,1);return res.json({message:'Movie deleted',movie:deleted});});
export default router;
