// src/components/Nav.tsx
import { Link } from 'react-router-dom';

export default function Nav() {
  return (
    <nav className="bg-transparent text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">KawTimPC</Link>
        <div className="space-x-8 text-lg font-bold">
          <Link to="/">Home</Link>
          <Link to="/builder">Build PC</Link>
          <Link to="/builds">Completed Builds</Link>
        </div>
      </div>
    </nav>
  );
}