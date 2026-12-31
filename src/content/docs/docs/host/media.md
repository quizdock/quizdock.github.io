---
title: Media
description: Add pictures, videos and audio to QuizDock questions and slides, what the editor converts, the size limits, alt text, credits and the media library.
sidebar:
  order: 6
---

Questions and slides can carry pictures, videos and audio. You upload the file in the editor; the browser converts it, and QuizDock plays it in sync on the big screen and on the devices that should hear it. This page covers the editor side. For the overview, see [Media](/media/).

## On the timeline

A question's or a slide's media are elements of its **Timeline**, drawn on two channels: the **Picture channel** (a picture or a video) and the **Sound channel** (an audio, or the video's own sound). **+ Element** offers a **Picture**, a **Video** or an **Audio**; click one on the timeline to set it. See [Create a quiz](/docs/host/create-a-quiz/#the-timeline).

A video carries its own sound, so a question takes either a video, or a picture and an audio, never a video and a separate audio. On a [slide](/docs/host/slides/#the-slides-timeline), a muted video can go with an audio. **Layout** decides where the picture or video sits against the text. An **Image choice** question has no picture or video of its own: its answers are the pictures, and it can still play audio.

## Framing a picture

A picture is framed the same way on the big screen and the phones:

- **Fill**: **Whole** shows all of it; **Fill the frame** crops it to fill its place.
- **Crop point**, with **Fill the frame**: what stays in view when it is cropped. Pick one of the nine places of the grid: the centre, an edge or a corner.
- **Ratio**: the **File's** own, 16:9, 4:3, 1:1, 3:4, or **Free**, written W:H (between 1:4 and 4:1).

Behind the text, the picture fills the area and only the crop point applies.

**Progressive reveal**, added from **+ Element** once there is a picture: blurred while the question is read, the picture sharpens from the answers' opening, on the phones too, and is sharp after the time you set (**Sharp after (s)**).

## Use Chrome or Edge to upload

The browser converts every file before sending it; the server never converts anything. Conversion and playback are built and tested on Chromium browsers (Chrome, Edge). Firefox cannot convert video to H.264: upload videos from Chrome or Edge. In other browsers, the editor, the console and the projection show **This page is built for Chrome, Edge or another Chromium browser.**

What the editor makes of your file:

| You upload | Stored as |
|---|---|
| A picture | WebP, at most 1920 pixels. An animated GIF keeps only its first frame. |
| A video | MP4 (H.264 video, AAC audio), at most 1080p and 30 frames per second, compressed to fit the size limit. |
| An audio file | M4A (AAC). |

SVG pictures are refused. A QuickTime `.mov` is converted to MP4 like any other video. When a browser cannot read or convert a file, convert it first with a dedicated tool: HandBrake for videos (MP4 H.264), Audacity for audio. A video shot on an iPhone is often HEVC: convert it, or set the camera to "Most Compatible".

The same file uploaded twice is recognised and stored once.

## Size limits

By default, a picture can weigh up to 10 MB, a video up to 50 MB and an audio file up to 10 MB. Whoever runs your instance can change these limits (see [Settings](/docs/admin/settings/)). A video too long to fit, even compressed, is refused: shorten it first.

On the [live demo](https://quizdock-standalone.onrender.com) uploads are off, including the media inside an imported quiz.

## Alternative text and credits

- **Alternative text**: read aloud by screen readers. Describe what the picture shows when it carries part of the question; leave it empty when it is decoration. In an **Image choice**, every picture needs one: it is the answer for whoever cannot see it.
- **Credit**: author, licence and source, for example "Photo: Lin Wei, CC BY 4.0, openverse.org". It shows in the preview's **Credits** and at the end of the quiz. A CC BY licence asks for it.

Credits matter if you share the quiz: the **Publish** window lists every media without one when you choose the community store. See [The store](/docs/host/templates-and-community/).

## The media library

Every media you upload is kept in your library, to use again. Open it from a picture, video or audio element (**My images**, **My videos**, **My audio**):

- **My media**: your own files. Search by name, alt text or credit. Each one shows **Used in {n} quizzes**, **Unused**, or **Kept for past results** when only an archived session still shows it. You can delete a media no quiz uses.
- **Global media**: files the administrators provide to every host. Picking one gives you your own copy, with its credit.
- **Find elsewhere:** links to free libraries such as Openverse or Wikimedia Commons, when the instance offers them.

Reusing a media from the library brings its alternative text and credit with it. A media that nothing uses stays in your library until you delete it, or an administrator cleans it up. When the instance's automatic clean-up is on, it goes after a day. See [Media of the instance](/docs/admin/media/#clean-up).

A picture written into the prompt's Markdown can come from the web. The editor suggests **Move to the media**: as the question's picture it is framed on every screen, zoomable on phones and loaded ahead.

## Audio options of a question

A question's **Audio** element offers **Waveform size**: **Small**, **Medium**, **Large** or **Hidden**. The waveform is drawn on the big screen and the phones; hidden, the audio still plays and your console still shows it.

In **The question's flow**, **Start the timer when the media ends** means listen first, then answer: nobody can answer while the audio or video plays, and everyone gets the full time afterwards.

Without "listen first", a media longer than the question's time stretches the question: it lasts until the end of the media plus the quiz's **Pause after a media**. The form says so, for example: "The media lasts 45 s: the question will last 46 s (end of the media + the quiz’s 1 s pause)."

Which devices play it, and the level every audio and video is brought to at playback, are the lobby's: **Who hears the audio** and **Sound level**, in **Lobby settings** → **Audio**. "Every device" includes the phones on site, which echo if they share a space. The files themselves are not changed. See [Audio and projection](/docs/host/sound-and-projection/#lobby-audio).

## On site

Phones on site show a question's picture; they play its video only when the lobby's **Who hears the audio** is **Every device**, otherwise the big screen does. A participant playing remotely gets the whole question, video and audio included. To avoid waits, devices receive the next question's media a few seconds before it appears, never its text or answers. See [Audio and projection](/docs/host/sound-and-projection/).

## Questions

### Can I embed a YouTube or Vimeo video?

No. QuizDock plays videos you upload. Download the video (when its licence allows) and upload it.

### Why was my video refused?

Most often it is an HEVC video from an iPhone, or an audio track that is not AAC, in a browser that cannot convert it. Upload it from Chrome or Edge, which convert it, or convert it first to MP4 H.264 + AAC with HandBrake. See [Troubleshooting](/docs/host/troubleshooting/).
