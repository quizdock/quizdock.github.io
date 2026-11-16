---
title: Try QuizDock
description: Three ways to try QuizDock in a few clicks — the live demo, your own instance on Render, or one container on your machine.
---

Three ways to see QuizDock work, from the quickest. None of them is meant to keep your quizzes.

## Without installing anything

Open the [live demo](https://quizdock-standalone.onrender.com). Every visitor shares one host account, media uploads are off and everything is wiped every hour.

## Your own instance online

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/quizdock/quizdock)

1. Choose the button above, sign in to Render, give the Blueprint a name and choose **Deploy Blueprint**. It is free.
2. When the service is live (a few minutes), open its **Logs**, search for `not set up yet` and copy the setup token on that line.
3. Open the service's `onrender.com` address, give the token and follow the setup wizard.

It is a trial. The instance sleeps after 15 minutes without a visit and takes about a minute to wake up. Everything on it is lost when it sleeps or restarts. Anyone who has its address and types your host name takes the host seat: keep nothing private on it.

## On your machine

With Docker, one command, then `http://localhost:18080`:

```sh
docker run -p 18080:3000 -v quizdock:/data fchaussin/quizdock:standalone
```

The setup token is in the log of that command. The [Quick start](/docs/#quick-start) goes on to a first game.

## Keep it

For quizzes you keep, several hosts or sign-in with your organisation's accounts: [choose a deployment](/docs/operator/choose-a-deployment/).
