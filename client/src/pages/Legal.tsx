import { Link } from "react-router";

export default function Legal() {
  return (
    <main className="mx-auto w-9/10 flex flex-col gap-y-8 py-8 md:w-3/4 xl:w-1/2">
      <header className="flex flex-col gap-y-3">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Terms &amp; Privacy
        </h1>
        <p className="text-sm text-description-text transition-colors duration-200">
          Updated <time dateTime="2026-11-24">November 24, 2026</time>
        </p>
        <nav className="flex flex-wrap gap-4 text-sm">
          <a href="#terms" className="underline">
            Terms of Service
          </a>
          <a href="#privacy" className="underline">
            Privacy Notice
          </a>
          <a href="#contact" className="underline">
            Contact
          </a>
        </nav>
      </header>

      <section id="terms" className="flex flex-col gap-4 border-t border-default-border pt-6">
        <h2 className="text-2xl font-semibold">Terms of Service</h2>

        <div className="flex flex-col gap-1">
          <h3 className="font-semibold">Using rooms</h3>
          <p className="leading-relaxed text-description-text">
            CoWatch lets you invite people to a room, vote on a film, and watch
            it together. Share invites with the people you mean to invite. Use a
            nickname and avoid posting other people’s private information.
            Harassment, impersonation, and attempts to disrupt the service are
            prohibited.
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="font-semibold">Room admins</h3>
          <p className="leading-relaxed text-description-text">
            Admins can promote members, remove members, and delete the room.
            Deleting a room ends the session for everyone. Admins also control
            shared playback.
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="font-semibold">Film and artwork rights</h3>
          <p className="leading-relaxed text-description-text">
            Film and image rights belong to their respective rights holders.
            Follow the license for the edition you use. Copyright status can
            vary by country and by edition. Film availability may change.
          </p>
          <div className="flex flex-wrap gap-4 text-sm">
            <Link
              to="/credits/licensing"
              className="underline underline-offset-4"
            >
              Film licensing
            </Link>
            <Link
              to="/credits/posters"
              className="underline underline-offset-4"
            >
              Poster credits
            </Link>
          </div>
        </div>
      </section>

      <section
        id="privacy"
        className="flex flex-col gap-4 border-t border-default-border pt-6"
      >
        <h2 className="text-2xl font-semibold">Privacy Notice</h2>

        <div className="flex flex-col gap-1">
          <h3 className="font-semibold">Room information</h3>
          <p className="leading-relaxed text-description-text">
            To run the room, CoWatch stores the room name, group size, member
            nicknames and roles, film picks, votes, and the shared playback
            position. Anyone with the invite can see the room name, creator’s
            nickname, and how full the room is. Members see each other’s
            nicknames. Picks and their authors become visible when voting opens,
            and vote totals appear in the results.
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="font-semibold">Room cookie</h3>
          <p className="leading-relaxed text-description-text">
            When you create or join a room, CoWatch sets a cookie with a random
            identifier to remember your seat. The app stores that identifier
            with your room membership. The cookie can last up to one year.
            Clearing it removes that browser’s access to the seat.
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="font-semibold">Hosting and video requests</h3>
          <p className="leading-relaxed text-description-text">
            Vercel serves the website and a hosted database stores room
            information. When your browser loads a film, it requests the video
            directly from its media host. These providers may process connection
            details such as your IP address and browser information to deliver
            and operate their services.
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="font-semibold">How long room data stays</h3>
          <p className="leading-relaxed text-description-text">
            Rooms stay in the app database until an admin deletes them. Admins
            can remove guests from a room. Deleting the room removes its
            members, picks, votes, and playback state from the app database.
            Hosting logs and backups may follow separate retention schedules.
          </p>
        </div>
      </section>

      <section
        id="contact"
        className="flex flex-col gap-4 border-t border-default-border pt-6"
      >
        <h2 className="text-2xl font-semibold">Contact</h2>
        <p className="leading-relaxed text-description-text">
          Use these contacts for questions, requests about your room data, or
          film and artwork rights concerns. For a rights report, include the
          title and the catalog page.
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-page-text">
          <a
            href="https://mail.google.com/mail/?extsrc=mailto&url=mailto%3Amusabudaqov6%40gmail.com"
            target="_blank"
            className="underline underline-offset-4 hover:text-page-link"
          >
            musabudaqov6@gmail.com
          </a>
          <a
            href="https://wa.me/994504753403"
            target="_blank"
            className="underline underline-offset-4 hover:text-page-link"
          >
            WhatsApp +994 50 475 34 03
          </a>
        </div>
      </section>
    </main>
  );
}
