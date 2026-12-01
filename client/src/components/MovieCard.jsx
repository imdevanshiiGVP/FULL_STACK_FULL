import { Heart, Ticket } from 'lucide-react';
import { useState } from 'react';

export default function MovieCard({ movie, onBook, onDelete, onEdit, compact = false }) {
  const [liked, setLiked] = useState(false);
  const poster = movie.posterUrl || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=700&q=80';
  return <article className={`movie-card ${compact ? 'compact' : ''}`}><div className="poster-wrap"><img src={poster} alt={`${movie.title} poster`} loading="lazy"/><span className="rating-badge">★ {Number(movie.rating || 0).toFixed(1)}</span><button className={`like-button ${liked ? 'liked' : ''}`} onClick={() => setLiked(!liked)} aria-label={liked ? 'Unlike movie' : 'Like movie'}><Heart size={17} fill={liked ? 'currentColor' : 'none'}/></button></div><div className="movie-info"><div className="movie-heading"><h3>{movie.title}</h3><span className="movie-price">${Number(movie.ticketPrice || 0).toFixed(0)}</span></div><p className="movie-meta">{movie.genre} <span>·</span> {movie.language} <span>·</span> {movie.duration} min</p>{movie.showTimes?.length > 0 && <div className="showtimes">{movie.showTimes.slice(0,3).map(time=><span key={time}>{time}</span>)}</div>}<div className="card-actions"><button className="book-button" onClick={() => onBook?.(movie)}><Ticket size={14}/> Book ticket</button>{onEdit && <button className="subtle-action" onClick={() => onEdit(movie)}>Edit</button>}{onDelete && <button className="subtle-action danger" onClick={() => onDelete(movie)}>Delete</button>}</div></div></article>
}
