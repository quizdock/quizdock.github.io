---
title: Slides
description: 'Add slides between QuizDock questions: ready-made layouts, headings and text, a picture or a video placed among them, a background, an audio, and variables filled in live.'
sidebar:
  order: 4
---

A slide is a step without answers: an introduction, a rule, a transition, a "next round" screen. It shows on the big screen and on the players' devices. Every new quiz opens on an intro slide; add others with **Add a step**, then **Slide** under **Type**.

## Layouts

A new slide takes its layout in **Add a step**, under **Layout**, with its first texts if you want them. Each layout is drawn as the slide it gives, with what it does below.

- The arrangements: **Title**, **Title and subtitle**, **Title and text**, **Title, text, media**, **Media and title**, **Text | media**, **Media | text**, **Title over media**, **Media only**, **Two columns**, **Title, two columns**, **Three columns**, **Section**, **Quote** and **Welcome** (the quiz's title and how to join, filled in by the lobby).
- **Place the media**: **Media above**, **Media below**, **Media left**, **Media right**, **Media behind** and **Media alone**. They only move the picture or video; your texts stay as they are. When the layout has a place for the media, **Media in the layout** stands for the first four.

On a phone held upright, columns stack one under the other, in reading order, and so does a picture beside its text. The big screen keeps them side by side.

Under **Content**, the slide shows its **Layout** and **Change**, which offers **Lay out the slide** (another arrangement) and **Place the media**. Your texts follow to the new arrangement, and **Undo** brings the previous one back. A text the new one has no place for is named below the fields ("No place in this layout: …"): it is kept aside while the slide is open, and not saved.

## Content

A slide with a layout has one field per place in it, under **Content**: **Heading**, **Subheading**, **Text** or **Source**, and in columns **Column 1**, **Column 2**…

A slide without a layout, such as a new quiz's intro slide or one made in an earlier version, is made of blocks:

- **Heading**, with a **Level** (H1 or H2) and an alignment.
- **Text**, in the [text editor](/docs/host/create-a-quiz/#the-text-fields), with its **Text alignment** and **Text size** (S, M, L) in its bar. The field is aligned as the slide will show it.
- **Media**: where the slide's picture or video goes among the blocks. It comes with a layout, once per slide; the media itself is set on the timeline.
- Columns, from a layout: each column holds its own blocks; two columns have a **Column split**.

**Heading** and **Text**, under the blocks, add one, at the bottom or in a column. Drag a block to reorder it, or remove it (**Undo** brings it back). **Layouts** lays such a slide out while it holds nothing yet. A slide holds up to 30 blocks, 10 per column. An empty block is left out when you save.

The **Preview** shows the slide as it will appear; click a part of it to go to its field. See [Create a quiz](/docs/host/create-a-quiz/#the-editors-columns).

An **Image** block from an earlier version still shows and can be edited; **Make it the slide’s media** turns it into the slide's media, set on the timeline and placed by a Media block.

A slide must show something: a heading, a text, a media or a background. A draft can keep an empty slide for later; a ready quiz cannot, and the editor offers to move the quiz back to draft to save it as it is.

## Background and contrast

**Background** is **The theme’s** (the [quiz theme](/docs/host/quiz-themes/)'s background, the default), an **Image**, a **Gradient** (two or more colours with **Add a colour**, and an **Angle**) or a plain **Colour**. An image is laid as a **Watermark**, **Cover** (with a **Veil**), **Whole** or a **Pattern**, with its size, opacity, blur and greyscale. For a **Cover**, the **Crop point** says what stays in view when the picture is cropped to the screen: one of the nine places of its grid. On your own background, choose the **Text contrast**: **Light text** or **Dark text**, and **Outline (halo, like subtitles)** to keep text readable on a busy picture.

## The slide's timeline

Under the preview, the slide's **Timeline** holds its media, as a question's does: **+ Element** offers a **Picture**, a **Video** or an **Audio**. A slide shows a picture or a video, not both, and plays one audio at a time.

- A **Video** has **Loop**: on, it runs as long as the slide shows; off, it plays once and stays on its last frame, and in automatic mode the slide waits for its end. **Audio** plays the video's own sound; off, the video is muted and the slide can have an audio of its own.
- **Layout** places the picture or video: below or above the blocks, left or right of them, behind them (filling the slide), or alone in their place. The **Place the media** layouts do the same.

**The slide's flow**, under the content, sets the **Auto-advance (automatic mode)**: **Default duration (5 s)**, **Manual: the host clicks**, or **Custom duration…**, from 1 to 600 seconds. In manual mode the host always moves on by hand. When the slide moves on by itself, its time runs down in a bar at the top, on the big screen and the phones.

Who hears a slide's audio follows the lobby's setting; see [Audio and projection](/docs/host/sound-and-projection/). Upload rules are on [Media](/docs/host/media/).

## Variables

A heading, a text or a question can name the quiz and the lobby. **{…}** in the field's bar lists the variables, the quiz's then the lobby's, and writes the one you pick where the cursor is; you can also type one. The list shows what the quiz's read; the lobby's are filled once the quiz is played. In the editor's fields a variable stays as written; everywhere else it is replaced.

| Variable | Replaced by |
|---|---|
| `{title}` | The quiz's title |
| `{description}` | The quiz's description |
| `{questions}` | How many questions it has |
| `{author}` | Its author |
| `{tags}` | Its tags |
| `{license}` | Its licence |
| `{room}` | The lobby's name |
| `{host}` | The host's name |
| `{pin}` | The lobby's PIN |
| `{join}` | The address to join (host/join) |
| `{players}` | How many participants are connected |
| `{question}` | The number of the question that follows the slide |
| `{total}` | How many questions the quiz has |
| `{remaining}` | How many questions are left, the next one included |
| `{date}` | Today's date |
| `{time}` | The time |

For example, a slide halfway through can read "Round two: `{remaining}` questions to go" and a welcome slide "Join at `{join}` with PIN `{pin}`".

## Questions

### Can a slide embed a YouTube video?

No. A slide plays a video you upload. QuizDock does not embed videos from other sites.

### Do slides count in the score?

No. Slides carry no answers and no points.
