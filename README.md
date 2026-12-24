# CoWatch

[Open CoWatch](https://cowatchcinema.online/)

CoWatch is a watch-party app for friends who want to pick a movie and watch it together from different devices. Share a room link and join with a nickname. No account is required.

## How it works

1. Create a room and send the invite link to your friends.
2. Everyone suggests one hosted movie in secret, then votes for someone else's pick.
3. Watch the winner together. The host controls playback, and a jump to another time needs the group's approval.

You can also browse the catalog on your own. Hosted titles play in CoWatch, and other titles link to external providers.

## Tech stack

- **Frontend** — React, TypeScript, Vite, React Router, and Tailwind CSS
- **Backend** — Express and TypeScript, with Prisma and PostgreSQL for rooms, votes, and playback state
- **Hosting** — Vercel for the app and API, and Cloudflare R2 for hosted videos

## Folder structure

```text
CoWatch/
├── client/
│   ├── public/          # Posters, logos, and other images
│   └── src/
│       ├── components/  # Parts shared by different pages
│       ├── context/     # Language and theme settings
│       ├── data/        # Movie lists, translations, and credits
│       └── pages/       # One main component for each screen
├── server/
│   ├── app.ts           # API routes for rooms, votes, and playback
│   ├── db.ts            # Connects the API to PostgreSQL
│   ├── dev.ts          # Starts the API on your computer
│   └── prisma/         # Database tables and updates to them
└── api/
    └── handler.ts      # Runs the API on Vercel
```

## React components

### Shared parts

| Component | What it does |
| --- | --- |
| `App` | Chooses which page to show for each URL. |
| `Navbar` | Shows the main menu and the language and theme controls. |
| `Footer` | Links to the legal pages and credits. |
| `Contact` | Opens the email and WhatsApp links. |
| `CatalogControls` | Shows the search box, filters, and sorting options. |
| `MovieCard` | Shows a movie's poster, title, and watch option. |
| `WatchButton` | Opens a list of external places to watch a movie. |
| `JoinRoom` | Opens the form where a guest enters an invite link or room ID. |
| `LeaveRoomButton` | Lets a member leave the room. |
| `DeleteRoomButton` | Lets the host confirm and delete the room. |
| `LanguageProvider` | Shares the chosen language across the app. |
| `ThemeProvider` | Shares the light or dark theme across the app. |

### Pages

| Component | What it does |
| --- | --- |
| `Home` | Introduces CoWatch and links to room creation. |
| `Catalog` | Lists movies and applies search, filters, and sorting. |
| `MovieDetails` | Shows movie information and plays hosted movies. |
| `CreateRoom` | Creates a room and sets its name and group size. |
| `JoinRoomPage` | Asks the guest for a nickname and joins the room. |
| `Lobby` | Shows room members and handles movie suggestions, voting, and results. |
| `WatchRoomPage` | Keeps the players in sync and handles requests to jump to another time. |
| `Legal` | Shows the terms of use and privacy notice. |
| `PosterCredits` | Shows who made the posters and where they came from. |
| `Licensing` | Explains the permissions for movies and posters. |
| `NotFound` | Shows an error when the page does not exist. |

## Run locally

You need Node.js 24 and a development PostgreSQL database.

### First-time setup

Create `server/.env` and set `DATABASE_URL` to the connection string for your development database. Then install the dependencies from the project root.

```sh
npm ci
npm --prefix client ci
npm --prefix server ci
```

`--prefix` tells npm which folder to use. Run the next commands to create the database tables and return to the project root.

```sh
cd server
npx prisma migrate deploy --config prisma7.config.ts
cd ..
```

### Start the app

From the project root, run one command to start both the frontend and backend.

```sh
npm run dev
```

Open the local URL printed by Vite.
