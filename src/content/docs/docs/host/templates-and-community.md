---
title: The store
description: Take a QuizDock quiz from the store, offered on your instance or published in the community store, offer your own, share a quiz with the other hosts of your instance, and offer one to play alone.
sidebar:
  order: 8
---

You do not have to start from a blank quiz. The **Store** tab of **Quizzes** lists the quizzes the hosts of your instance offer, and, when your instance reads it, the community store's, published by other authors. This page covers taking a quiz from it, presenting a quiz another host shares, and offering or sharing your own.

## Four ways to share, four different things

| | Who sees it | What they get |
|---|---|---|
| **Share with the other hosts** (quiz settings) | The other hosts of your instance, in their quiz list | Your quiz itself, read-only. They can present it without keeping results, or choose **Create a quiz from this** to get a copy. |
| **Offer it on the home page, to play alone** (quiz settings) | Any visitor of the home page who may join a lobby | A game of their own, at their own pace, with no host. Nothing of it is kept. See [Offer a quiz to visitors](/docs/host/start-a-room/#offer-a-quiz-to-visitors). |
| **Offer to the store** | Every host of your instance, in **Store** | A copy in the store, to take independent copies from. |
| **Export for publication** | Anyone, once you publish the file in the community store | A file checked against what the community store accepts. |

## Present a quiz another host shares

A quiz another host shares shows in your quiz list, read-only, with its owner's name. The list stands on your own quizzes at first: under **Owner**, choose **Everyone** or the host's name. You can present it as it is, without a copy of your own. It must be ready, with at least one question. Choose **Present without keeping results**, on its card in the quiz list or in its read-only view, next to **Create a quiz from this**; or pick it in a lobby's quiz picker (**Choose the quiz**, **Change quiz**), where it is marked "by {name}, nothing kept". **Play alone**, in its card's menu (⋮), plays it at your own pace.

Nothing of such a game is kept: no session in **History** or **Sessions**, no results, no answers. In the lobby, **Record all answers** and **Personalised tracking** are greyed: "Another host’s quiz, presented as it is: nothing of it is kept." No **Archive this quiz's results** is offered when it ends. The players' notice says "Nothing of this quiz is recorded: neither your taking part nor your answers." In a lobby, the quiz counts in the live lobby standings while the lobby is open.

Ratings still reach the quiz: its owner reads them in **Reviews**, as **Anonymous**, with no nickname.

The owner may edit, unshare or delete the quiz meanwhile: a game in progress plays to its end, as the quiz was when it started. Once the quiz is no longer shared or ready, it cannot be presented again.

To keep the results, choose **Create a quiz from this** first, and present your copy.

## Find a quiz in the store

**Store** lists, in one list:

- the quizzes offered on your instance, marked **Local**, including the sixteen sample quizzes QuizDock ships, one per country (**Discover France**, **Discover Japan**…);
- when your instance reads the community store, the quizzes other authors publish, each marked with where it comes from, such as **github.com/quizdock**, its repository under its title.

Search, filter by origin (**All**, **Local**, **Community**), language and tags, and sort (**Recently offered**, **Title (A–Z)**, **Most questions**). Open a quiz to preview its questions and slides, its author and its licence; a community quiz also shows its **Source** and **Report a problem**.

## Take a quiz

- **A quiz of your instance:** choose **Create a quiz from this**.
- **A community quiz:** choose **Download a copy**, which gives its size. Your instance downloads it: the card shows the download while it runs. If it fails, the card says why, with **Try again**.

Either way, you get an independent copy in **My quizzes**, with its own media: yours to rename, cut and present. It is ready to present at once, unless one of its steps is unfinished: it is then a draft. Nothing is pushed back to you afterwards: if the author offers a new version, your copy does not change. Taking a community quiz again, while the store holds the same version, opens that copy, as long as you have not changed or archived it.

Quizzes from the community come from other authors: check the source, the licence, the answers and the media credits before you play one. **Report a problem** opens the author's issue tracker with the quiz's details filled in.

## Offer a quiz to the store

1. Mark the quiz ready (**Publish to present**).
2. In its settings, under **Sharing**, choose a **Licence** (CC0, CC BY 4.0 or CC BY-SA 4.0). A quiz in the store is meant to be reused, so the licence is required: it travels with every copy. Add a few **Tags**, and check the quiz's **Language**, so that other hosts find it.
3. In **More**, choose **Offer to the store**, then confirm.

The editor confirms with "Offered to the store (revision 1)." Other hosts take their own copies and change them as they please; your quiz is never modified by what they do. Offering it again later replaces its entry in the store with the new version and raises its revision.

To stop offering it, open it in **Store**, then its menu (⋮) and **Withdraw**. Only its author or an administrator can withdraw it. The copies already taken are not touched.

You must hold the rights to the quiz's content and media. Credit each media (author, licence, source) in its **Credit** field; see [Media](/docs/host/media/).

Quizzes cannot be offered to the store on the [live demo](https://quizdock-standalone.onrender.com).

## The community store

Whether your instance reads the community store is its administrators' choice: a switch in **Administration → Quizzes**, **Community store**, turns it on with the official store, and other stores can be added by their address. Turned off, the default, the instance makes no request to any store. Ask whoever runs your instance. See [the community store](/store/).

## Publish to the community store

**Export for publication** (in **More**) checks the quiz against what the community store accepts, then downloads the file to put in your own quiz repository for the store. It lists:

- **The quiz is ready**;
- the **Language**, the **Licence** and the **Tags** (at least one);
- the **Size**, at most 20 MB by default;
- **{n} media without a credit**, or **Every media has a credit**.

Each check that fails says how to fix it. **Short name** is how the store knows the quiz in your repository; changing it later makes a new quiz for the store. The [authors' guide](https://github.com/quizdock/quizdock-store/blob/main/CONTRIBUTING.md) describes how to publish the file; questions go to [Help with the store](https://github.com/orgs/quizdock/discussions/321).

## Questions

### Does someone who copied my quiz get my changes?

No. A copy is independent from the moment it is taken. Offering it again updates its entry in the store, so later copies get the new version; earlier copies stay as they were.

### Can other hosts change a quiz I share with them?

No. A quiz shared with the instance's other hosts is read-only for them. They can present it without keeping results, or create their own copy.

### Do I see the results when another host presents my quiz?

No. Nothing of their game is kept, for them or for you. Only the ratings reach you, in **Reviews**, without a nickname.

### Can I share a quiz that uses photos from the web?

Only if you hold the rights to them. Pick media under a free licence (the media library links to free libraries when the instance offers them) and credit each one.
