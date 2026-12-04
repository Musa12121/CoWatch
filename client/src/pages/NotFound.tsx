import { Link } from "react-router";

export default function NotFound() {
  return (
    <main className="mx-auto w-9/10 py-12 flex flex-col items-center justify-center gap-3">
      <h1 className="text-3xl font-bold">404 · Page not found</h1>
      <Link
        to="/"
        className="mt-6 inline-block rounded-lg px-5 py-3 font-bold bg-main-button-background text-main-button-text transition-colors duration-200"
      >
        Back to Home
      </Link>
    </main>
  );
}