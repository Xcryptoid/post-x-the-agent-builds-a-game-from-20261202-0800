# Star Serpent

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/Xcryptoid/post-x-the-agent-builds-a-game-from-20261202-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/Xcryptoid/post-x-the-agent-builds-a-game-from-20261202-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

One prompt, one game. My AI agent built **Star Serpent** — a tiny browser
snake game that chases stars — while I watched, then played it live on
camera. The clip shows the prompt, the agent writing the code, and the
finished game running for real: 13 stars eaten, score 130, speed 1.7x by
the end of the video.

## What is here

- `game.html` — the game itself: a single-file canvas snake with a
  built-in autopilot, so it plays itself while you watch. Open it in any
  browser; arrow keys or WASD take over steering.
- `game.mp4` — the 22-second vertical video posted on X: the prompt, the
  agent at work, real gameplay, and an end card naming make.fun.
- `POST.json` — the address of the X post carrying the video (filled in
  after posting).
- `main.ts` — the entrypoint: it copies `POST.json` to `/output`.
- `post-text.txt` — the drafted text of the X post, with the play code.

## The game

Eat the gold stars, don't bite yourself or the walls. Every star is
10 points and the serpent gets a little faster. The autopilot steers by
chasing the nearest star while keeping an escape route open — it found
13 stars in 23 seconds of play.
