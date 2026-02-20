// src/pages/NotFound.jsx
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-8">
      <p className="section-tag mb-6">404 — Not Found</p>
      <h1 className="font-display text-[clamp(60px,12vw,140px)] font-300 leading-none mb-6 text-gold">
        Lost?
      </h1>
      <p className="text-cream-dim text-lg max-w-md mb-10 font-300">
        This page doesn't exist, but the finest pieces in our archive do.
      </p>
      <Link to="/" className="btn-gold">
        <span>Return Home</span>
      </Link>
    </div>
  );
}
