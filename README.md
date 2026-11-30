# Hivemind

A daily crowd-reading game for Reddit, built with Devvit Web for Reddit's Game of the Day Hackathon. Built from scratch during the hackathon period (started Nov 26, 2026).

- Play it: https://www.reddit.com/r/hivemind_ali_dev/ (open the newest post and tap "Place your take")
- Code: https://github.com/ali-high-level/hivemind-ali

## How to play (30 seconds)

Every day there is a new question with two opposite answers, for example "Tea or coffee?" with Tea on the left and Coffee on the right.

1. Your take: slide to where you stand.
2. Read the crowd: guess where everyone else will land on average.
3. Reveal: see the live distribution of the whole community, your crowd-reading score and your day streak.

The closer your guess is to the real crowd average, the higher your score: score = max(0, 100 - 2 x |your guess - crowd average|). Each score comes with a tier name (Mind reader, In sync, Close call, Off the mark, Different wavelength). First-time players get a short "How it works" screen.

## The daily loop

- A new post is created automatically every day. A scheduled job runs every 30 minutes and creates the day's post only if it does not exist yet, so a missed run heals itself.
- The result screen shows Yesterday's hive, your last 7 scores and your streak.
- Every post carries a comment from the app that starts a discussion about the question.

## Written by the community

Tomorrow's question is chosen by the players:

1. After playing, players vote for suggestions or send their own from the result screen. A suggestion is one box, like "Tea or coffee". One suggestion per player per post, one vote per player per suggestion.
2. When the next daily post is created, the top-voted suggestion becomes the question and its author is credited ("Spectrum by u/name").
3. If nobody suggested anything, the app falls back to the top-voted valid Reddit comment in the format "Question: Left vs Right", and then to a built-in list of spectra, so the game never runs out of content.

## Reddit features used

Interactive posts (an inline card plus an expanded game), the Reddit API (custom posts, comments, current user), Redis storage, scheduled jobs, and community voting and discussion in comments.

## Tech

- Devvit Web with React 19, Tailwind and Vite on the client
- Hono server routes with Redis for guesses, buckets, streaks, history and suggestions
- All input is validated on the server (0-100 integers, one guess per user per post, length and link checks on suggestions)

## Development

    npm install
    npm run dev      # playtest in the dev subreddit
    npm run deploy   # type-check, lint, upload
