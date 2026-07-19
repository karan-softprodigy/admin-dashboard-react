import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-canvas text-center dark:bg-dark-canvas">
      <p className="text-xs font-medium text-ink-soft dark:text-white/40">404</p>
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <Link to="/" className="mt-2 text-sm font-medium text-indigo hover:underline">
        Back to dashboard
      </Link>
    </div>
  );
}
