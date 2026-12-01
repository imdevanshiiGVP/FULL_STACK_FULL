import { Link, NavLink } from 'react-router-dom';
import { Clapperboard, Menu, Ticket, X } from 'lucide-react';
import { useState } from 'react';

export default function Header({ tickets }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="site-header"><Link to="/" className="brand" onClick={close}><span className="brand-mark"><Clapperboard size={20}/></span>CINE<span>VERSE</span></Link><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button><nav className={open ? 'navigation open' : 'navigation'}><NavLink onClick={close} to="/">Home</NavLink><NavLink onClick={close} to="/movies">Movies</NavLink><NavLink onClick={close} to="/now-playing">Now playing</NavLink><NavLink onClick={close} to="/about">About</NavLink><NavLink onClick={close} to="/contact">Contact</NavLink><NavLink onClick={close} to="/add-movie" className="nav-add">+ Add a movie</NavLink></nav><div className="ticket-count"><Ticket size={17}/><span>{tickets} tickets</span></div></header>;
}
