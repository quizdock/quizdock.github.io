---
title: Audio and projection
description: Put the QuizDock projection on the big screen, from your computer or another one, turn its audio on, set the lobby's effects and music, and control media from the console.
sidebar:
  order: 13
---

In a lobby you work with two screens: the console, for you, and the projection, for the audience. The projection plays the audio; the console stays silent. This page covers setting both up, the lobby's audio, and controlling media during the game.

## The console and the projection

The console has three views: **Console** (your controls), **Projection** (what the big screen shows) and **Participant** (a read-only preview of what a phone shows).

To put the projection on the big screen:

1. In the console, choose **Projection window**, above the stage. It opens the projection in a new tab.
2. Drag that tab out of the browser window, onto the projector or the second screen.
3. Choose **Fullscreen** in it.
4. Click once anywhere in the projection and choose **Turn audio on**.

The browser allows audio only after a click in the window that plays it, not in the console. Once is enough for the whole lobby.

The console never plays the quiz's audio, so you can keep it on a laptop facing you. Use Chrome or Edge for the console and the projection: they are what QuizDock is built and tested on.

## Project from another device

When the projector hangs on another computer than yours, make a screen on that computer the lobby's projection:

1. In the console, choose **Project from another device**, the button next to **Projection window**.
2. On the computer connected to the projector, open the address it shows, or scan its QR code. Its **Share** sends that address alone, through the share sheet or the clipboard.
3. That screen shows a **Projection code** of 4 digits, in its bottom-left corner.
4. Type it in **Code shown on that screen** and choose **Make it the projection**. The console says "That screen is now the lobby's projection."

The screen stays the projection when it reloads or reconnects. Then choose **Fullscreen** and **Turn audio on** in it, as above.

Only the projection (the window **Projection window** opens, or a screen you paired) drives the media: it plays the audio, the console waits for it before a question with media, and the other devices follow its place in an audio file or a video. Any other screen opened with the PIN is a copy, like a participant's: it follows the game and drives nothing.

## Lobby audio

The console's gear, **Lobby settings**, holds the lobby's audio in three tabs. A new lobby plays no music and no effect until you turn them on. Open it in the lobby or at any moment of the game. Next to it, the room sound sets the projection's **Master** level and mutes it; **All audio settings** opens the tabs.

**Audio**:

- **Projection audio** switches the projection's audio off and on; while it is off the room sound button turns red (**Room sound muted**), and the levels are kept for when it is back.
- **Who hears the audio**: **Projection only**, **Projection and remote participants** (the default) or **Every device**. It holds for the whole lobby: the quiz's audio, the music and the effects. Changed during a quiz, it applies from the next step.
- **Sound level**: every sound of the lobby is brought to **Loud (−14 LUFS, streaming)**, **Balanced (−16 LUFS)** (the default) or **Calm (−23 LUFS, broadcast)**. The files are not changed.
- Three levels balance the lobby: **Media** (the quiz's own audio and videos), **Music** and **Effects**. Each can be muted on its own.

**Music**: **None** or an audio file from the library. **When it plays**: **While participants answer** (it steps out while a question plays its own audio or video, and between questions, then comes back where it was), **All game, quieter between answers**, or **All game**. **Customize by period** sets a music for each period of the game (**Custom**); **Save this setting…** keeps it under a name, listed under **My settings** in all your lobbies.

**Sound effects**:

| Effect | When it plays |
|---|---|
| **Question start** | When each question appears, except a question that plays its own audio or video. |
| **Answer received** | Each time an answer comes in. |
| **Hint** | When a question's hint comes out, except a hint that plays its own sound or video. See [Hints](/docs/host/hints/). |
| **50:50** | When a question's 50:50 strikes its wrong answers. |
| **Countdown** | Over the last five seconds of the time, the end effect on zero. Stops if everyone has answered. |
| **Time's up** | When the question ends: on zero, or as soon as everyone has answered. |

Each effect is either **Built-in (synthesised)** (**Hint** and **50:50** have three built-in sounds to choose from) or **An audio file from the library…**: upload one, or take one of your audio files or of the instance's. **Hear "{name}" (here only)** plays an effect on your own device to check it. When the quiz's [theme](/docs/host/quiz-themes/) has an effect of its own, it plays instead of the built-in one; an effect you pick here still wins.

The projection plays all of it. Participants following from home also hear the music and the effects; phones on site stay silent. See [Remote participants](/docs/host/remote-participants/).

## The quiz's own audio and videos

Which devices play a question's audio or video follows the lobby's **Who hears the audio**. Every audio and video is played at the lobby's **Sound level**, so the volume stays even. See [Media](/docs/host/media/).

During a question with media, the console shows the transport:

- play and pause, and **Restart the media from the top**;
- click the waveform to move in the audio.

Moving in the audio does not change the timer. On a question set to **Start the timer when the media ends**, the audio cannot be moved until it ends ("The answers open when the audio ends"), and pausing pauses the game.

## Waiting for the media

Before a question with media, every device that plays it loads the file. The console shows **Next media loaded: 12 / 14 devices**, and whether the projection is ready. The question starts when every device is ready, or when the wait runs out (10 seconds by default, set for the instance). **Start anyway** starts without the late devices; **Still loading:** names them.

## Animated transitions

**Animated transitions**, in **Lobby settings** → **Screens**, switches the transitions between steps on and off for this lobby. Turn them off for a slow projector. A device whose system asks for reduced motion keeps simple fades only.

## Each device's own mix

A participant's device that plays audio has a speaker button, with its mute and its volume. **Mixer** opens **This device’s mix**: a volume and a mute for **Questions**, **Music**, **Effects** and **Interface**. It changes only that device. The projection has none: its audio is set from the console. The lobby's music and effects are yours to set.

## Questions

### Why is there no audio on the big screen?

The projection window needs one click, in that window: choose **Turn audio on**. Then check that **Projection audio** is on in **Lobby settings** → **Audio**, and the computer's own volume and output.

### Why do I hear nothing on my laptop?

The console is silent on purpose. Audio comes from the projection window. To check an effect, use **Hear "{name}" (here only)** in **Lobby settings** → **Sound effects**.

### Can the phones on site play the audio?

Yes, with **Every device** in the lobby's **Who hears the audio**. Phones that share a space then echo each other, so keep it for players in different places.
