---
title: Troubleshooting for hosts
description: Fix the problems QuizDock hosts and players meet most often, from a PIN that does not work to a silent projector or a refused video.
sidebar:
  order: 18
---

Most problems in a lobby come from the network address, the browser's audio policy or a choice made in the lobby. Find the message or the symptom below; the sections after the tables cover the longer cases. When the cause is an instance setting, ask whoever runs your instance.

## Joining a lobby

| Symptom or message | Cause | Fix |
|---|---|---|
| "No open lobby with this PIN. Check the big screen." | A typo in the PIN, or the lobby is closed. | Check the 6 digits on the big screen. A closed lobby's PIN does not work again: open a new lobby. |
| "This lobby is closed to newcomers; a participant coming back still gets in." | You closed it with the lock in the console. | In the console, switch **Closed to newcomers** back to **Open to newcomers**. |
| "This nickname is already taken in this lobby." | Another player has it. | Pick another nickname. |
| "The nickname must be between 2 and 20 characters." | Too short or too long. | 2 to 20 characters. |
| "Too many wrong PINs from this address. Try again in a minute." | Too many wrong PINs from one network address within a minute. Phones on the same Wi-Fi often share one address. | Wait a minute, then type the PIN carefully, or share the QR code or the direct link instead. |
| Phones cannot open the address at all | The invitation address is `localhost`, or on a network the phones are not on, or a firewall blocks the port. | See [Phones cannot reach the lobby](#phones-cannot-reach-the-lobby). |
| Phones warn that the address is not secure | The instance is served over HTTPS and the invitation address is a local `http://` one. | Use the public address when there is one. |
| Players are asked to sign in | OIDC mode with **Accounts required**. | Players sign in, or choose **Open access** at the next launch if the instance allows it. |
| "This quiz is no longer offered." | A quiz to play alone was taken off the home page: back to draft, or its host no longer offers it. | Pick another quiz on the home page. |
| "Too many solo games started from this address. Try again in a minute." | More than 20 games played alone started from one network address within a minute. | Wait a minute, then choose **Play** again. |
| "You have been removed from the lobby." | The player was banned. | The ban ends after the time chosen (5 minutes by default). |

## During the game

| Symptom or message | Cause | Fix |
|---|---|---|
| No audio on the big screen | The browser allows audio only after a click in the projection window. | Click in the projection window and choose **Turn audio on**. See [No audio](#no-audio). |
| "Video started without audio (blocked by the browser)" | The same browser rule. | Click once in the projection window. |
| The console is silent | On purpose: the projection plays the audio. | Use **Hear "{name}" (here only)** in **Lobby settings** → **Sound effects** to check an effect. |
| "Loading the question’s media" lasts | Some devices are still loading the media. | Wait (10 seconds at most by default) or choose **Start anyway**. |
| "Your answer arrived too late: it is not counted." | The answer reached the server after the question closed (end of time plus 0.3 seconds). | Nothing to fix: late answers score 0. |
| "Too early: the answers were not open yet. Answer again." | The player answered during the reading time. | Answer again once the answers open. |
| "Quiz paused — host disconnected." | Your console lost the connection. | Reopen the lobby with **Resume** in **Open lobbies** within 2 minutes. |
| Phones show no video | Phones on site play a question's video only when the lobby's **Who hears the audio** is **Every device**: otherwise the big screen does. | Players who cannot see the big screen choose **Remote** when they join. |

## Editing and presenting

| Symptom or message | Cause | Fix |
|---|---|---|
| "The quiz must be “ready” to be played (RG-02)." | The quiz is a draft. | Choose **Publish to present**. |
| "{n} steps are unfinished: complete them to publish the quiz." | Some questions or slides are incomplete. | Open each one from the checklist and finish it. |
| "This quiz is being played in a lobby: close the lobby first." | You tried to delete a quiz that a lobby is playing. | Close the lobby, then delete. |
| "Someone saved at the same time. Try again." | Two saves arrived together. | Save again. |
| "The host seat is held by someone else: you can only join lobbies as a participant." | Local mode: another person holds the seat. | Wait for the seat to expire, ask the holder to release it, or ask an administrator to free it. |
| "This name does not hold the seat: only its holder signs back in." | The name typed is not the seat holder's. | Type the exact name used to take the seat. |
| "Wrong passphrase." | Local mode: the seat is locked, and the passphrase typed is not the one it was taken with. | Type it again. After 10 wrong ones from an address, wait 15 minutes. An administrator can free the seat. |
| "Host role required." | OIDC mode: your account has no host role. | Ask whoever runs your instance for the **Quiz host** role. |

## Importing

| Message | Cause | Fix |
|---|---|---|
| "Not a QuizDock bundle (quiz.json + media/, zipped)." | The file cannot be read, or its structure is not QuizDock's: a `.zip` not made by QuizDock's **Export**, a `quiz.json` that is not JSON or misses a part. | Export the quiz again from QuizDock, or check the `quiz.json` against the format. |
| "Use the original Kahoot spreadsheet template (.xlsx), with one sheet." | The spreadsheet is not Kahoot's template. | Copy the questions into the official template, or use the chatbot conversion. |
| "No valid questions found. Check row 9 and the Kahoot template." | No row could be converted. | Check the rows from row 9 down. |
| "This file is in QTI 1.2, which QuizDock does not read. Export it as QTI 2.1, 2.2 or 3." | The other tool exported an older version of the format. | Export it again in one of these versions. |
| "No QTI question was found in this package." | The package holds no question QuizDock can find. | Check what the other tool exported. |
| "File too large to import (at most 50 MB)." | The file is over the instance's import limit. | Lighten the media, or ask whoever runs your instance. |

See [Import a quiz](/docs/host/import-a-quiz/).

## Phones cannot reach the lobby

1. Look at the invitation address in the console. `localhost` or `127.0.0.1` only works on the computer itself: choose another address under **Invitation address**.
2. On a local instance, pick the computer's address on the network the players use (an IP such as `192.168.x.x`, with the port of the page). When no local address was detected, **Why this address?** shows where to find it on Mac, Windows and Linux.
3. Check that the phones are on the same Wi-Fi as the computer. Guest Wi-Fi networks often keep devices apart.
4. Check that the computer's firewall lets the port through.
5. Test with your own phone: scan the QR code before players arrive.

The invitation address cannot change once the quiz has started. If no local address is listed, type it under **Other address…**; whoever runs your instance can make it appear. See [Networking](/docs/operator/networking/).

## No audio

1. Click once anywhere in the projection window, and choose **Turn audio on** if it shows. The click must be in that window, not in the console.
2. Open **Lobby settings** → **Audio** and check that **Projection audio** is on (the console's room sound button is red, **Room sound muted**, when it is off) and that the **Media** level is up.
3. Check the lobby's **Who hears the audio**, in the same tab.
4. Check the computer's volume and its audio output (HDMI, speakers).
5. Use Chrome or Edge for the projection.

## A media is refused

| Message | Fix |
|---|---|
| "QuickTime files (.mov) are not accepted." | A `.mov` reached the server without being converted. Upload it from the editor in Chrome or Edge, which converts it to MP4, or export it as MP4 (H.264) with HandBrake. |
| "Unsupported video codec (…)." | Often a video shot on an iPhone. Convert it to MP4 H.264 with HandBrake, or set the camera to "Most Compatible". |
| "This browser cannot convert this video to MP4 H.264." | Use Chrome, Edge or Safari, or convert it first with HandBrake. |
| "This browser cannot convert this audio to AAC." | Try Chrome or Edge, or convert it first with Audacity. |
| "File too large (at most 50 MB for this kind of media)." | Shorten or compress the file. The limit is the instance's. |
| "Too long to fit the 50 MB limit for this kind of media, even compressed." | Shorten the video first. |
| "Media uploads are disabled on the demo instance." | Uploads are off on the [live demo](https://quizdock-standalone.onrender.com). |

SVG pictures are not accepted: export them as PNG. See [Media](/docs/host/media/).
