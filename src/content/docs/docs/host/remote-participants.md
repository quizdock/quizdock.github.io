---
title: Remote participants
description: Let QuizDock players follow from home or another venue, with the whole question, its video and its audio on their own device.
sidebar:
  order: 12
---

Players who cannot see the big screen can still play. A remote participant gets the whole question on their own device: its text, its answers, its picture, and its video and audio. This page covers how players choose, who hears what, and the limits.

:::note
Remote participation is built and tested on Chromium browsers (Chrome, Edge). Try it with your audience's devices before a session that matters.
:::

## How a player becomes remote

The join form asks every player **Where are you playing from?**:

- **On site**: "I can see the big screen". The phone shows the question's text, a small picture and the answers; the video and the audio are on the projection, unless they reach **Every device**.
- **Remote**: "The question, its video and its audio come to this device".

One of the two is ticked ahead: the one you set in the lobby, under the invitation, with **Participants**. It is **On site** unless you choose **Remote**, and each player can take the other. You can [keep your choice](/docs/host/start-a-room/#default-settings) for your next lobbies.

In the console's **Participants** column, a remote player is marked with a wifi icon, "Participating remotely". Their avatar carries a wifi badge, on the console and on the projection's lobby, standings and podium.

A remote participant answers on the same clock as everyone else. The question's media is scheduled to start at the same moment on every device that plays it.

## Who hears what

The lobby's **Who hears the audio**, in **Lobby settings** → **Audio**, decides which devices play the audio and videos, for every quiz of the lobby. Changed during a quiz, it applies from the next step.

| Choice | Big screen | Remote devices | Phones on site |
|---|---|---|---|
| **Projection only** | plays | silent | silent |
| **Projection and remote participants** (default) | plays | play | silent |
| **Every device** | plays | play | play |

"Every device" makes phones on site echo if they share a space: keep it for players who are each in a different place.

The lobby's music and effects (see [Audio and projection](/docs/host/sound-and-projection/)) follow the same setting: they also reach remote participants, unless it is set to **Projection only**. Phones on site stay silent.

A browser plays audio only after a tap on the page. When the quiz has audio, the tap on **Join the lobby** is that tap; when a later quiz of the lobby brings it, the lobby shows **Enable audio** and **Without audio** on the device. The speaker button at the top of the page mutes the device or sets its volume at any time.

## A bigger screen at home

In the lobby, a player can choose **Share the projection** to open the big screen on a tablet or a computer: "the whole question, big". It sends a link through the phone's share sheet or, where there is none, copies the link and shows a QR code to scan with the other device; for a remote participant, that screen plays the audio too. The link carries the PIN, never the participant's seat: they keep answering on their phone.

Any player can also switch their phone between **Back to my answers** and **Show the big screen**.

## What to expect

- Answers are timed by the server when they arrive. QuizDock does not compensate for a slow connection: a player on a poor network loses a little time on each answer.
- Each device downloads the question's media itself. Before each question, the console waits for the devices to load it (10 seconds at most by default) and shows **Start anyway**.
- Phones on site show a question's picture, and play its video only with **Every device**; remote devices play the video.

## Questions

### Can I run a quiz entirely remotely, with nobody on site?

Yes. In the lobby, set **Participants** to **Remote**: the join form then has it ticked for everyone, and each one gets the whole question on their own device. Share the PIN or the direct link by message. Choose **Projection and remote participants** or **Every device** for the audio.

### Does a remote player see the question before the others?

No. Devices receive the next question's picture, audio or video a few seconds ahead, never its text or its answers, and the answers open at the same time for everyone.

### Is it fair for players on a slow connection?

Partly. The question opens at the same moment for everyone, but the server times an answer when it arrives. A slow connection costs a little speed bonus; it does not change whether the answer is right.
