import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="mx-auto flex w-9/10 flex-wrap justify-between gap-4 border-t border-footer-border py-5 text-sm text-footer-text transition-colors duration-200">
      <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-4">
        <Link
          to="/#how-it-works"
          className="hover:underline underline-offset-4 hover:text-page-text"
        >
          About
        </Link>
        <Link to="/legal" className="hover:underline underline-offset-4 hover:text-page-text">
          Terms &amp; privacy
        </Link>
        <Link
          to="/credits/posters"
          className="hover:underline underline-offset-4 hover:text-page-text"
        >
          Poster credits
        </Link>
        <Link
          to="/credits/licensing"
          className="hover:underline underline-offset-4 hover:text-page-text"
        >
          Licensing
        </Link>
      </nav>

      <small className="text-sm cursor-default">
        © {new Date().getFullYear()} CoWatch
      </small>
    </footer>
  );
}
