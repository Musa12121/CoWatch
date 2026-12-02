import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="mx-auto flex w-9/10 flex-wrap justify-between gap-4 border-t border-[#4b473e] py-5 text-sm text-[#cbc0ad]">
      <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-4">
        <a href="#how-it-works" className="hover:underline underline-offset-4">
          About
        </a>
        <Link to="/legal" className="hover:underline underline-offset-4">
          Terms &amp; privacy
        </Link>
        <Link
          to="/credits/posters"
          className="hover:underline underline-offset-4"
        >
          Poster credits
        </Link>
        <Link
          to="/credits/licensing"
          className="hover:underline underline-offset-4"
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
