---
title: Try QuizDock
description: Three ways to try QuizDock in a few clicks — the live demo, a throwaway instance of your own on Render, or one container on your machine.
---

Three ways to see QuizDock work, from the quickest. None of them is meant to keep your quizzes.

## Without installing anything

Open the [live demo](https://quizdock-standalone.onrender.com). Every visitor shares one host account, media uploads are off and everything is wiped every hour.

## Your own instance online

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/quizdock/quizdock)

1. Choose the button above, sign in to Render, give the Blueprint a name and choose **Deploy Blueprint**. It is free.
2. When the service is live (a few minutes), open its `onrender.com` address. It is ready: choose **Host area**, type a name and present a quiz.

It is a throwaway trial, nothing to set up. The instance sleeps after 15 minutes without a visit and takes about a minute to wake up. Everything on it is lost when it sleeps or restarts. When you take the host seat, tick **Lock the seat with a passphrase**: without it, anyone who has the address and types your name takes your place. Keep nothing private on it. The administration asks for the `ADMIN_TOKEN` Render generated, in the service's **Environment**.

For quizzes you keep, your own address or your organisation's accounts: [choose a deployment](/docs/operator/choose-a-deployment/).

## On your machine

With Docker, one command, then `http://localhost:18080`:

```sh
docker run -p 18080:3000 -v quizdock:/data fchaussin/quizdock:standalone
```

The setup token is in the log of that command. The [Quick start](/docs/#quick-start) goes on to a first game.

## Keep it

For quizzes you keep, several hosts or sign-in with your organisation's accounts: [choose a deployment](/docs/operator/choose-a-deployment/).
