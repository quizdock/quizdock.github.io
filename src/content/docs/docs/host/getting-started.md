---
title: Get started as a host
description: Sign in to a QuizDock instance as a host, in local mode or with an identity provider, take a sample quiz and play your first game.
sidebar:
  order: 1
---

Here, the host is the **quiz host**: the person who presents the quiz to the lobby. This page takes you from the sign-in screen to your first game. It assumes someone has already installed QuizDock and given you its address. To try QuizDock without installing anything, open the [live demo](https://quizdock-standalone.onrender.com): it shares one host account between every visitor, has media uploads turned off and is wiped every hour. See [Try QuizDock](/docs/try/).

## The home page

The home page is for joining first:

- **Join a lobby**: the six boxes for a lobby's PIN;
- **Live lobbies**: the lobbies open at the moment, when the instance lists them. See [Listed on the home page](/docs/host/start-a-room/#listed-on-the-home-page);
- **Play alone**: the quizzes hosts offer to play without a host, and the sample quizzes on a new installation. See [Play a quiz alone](/docs/host/start-a-room/#play-a-quiz-alone);
- one line at the bottom: **Documentation**, **Something wrong, or missing? Tell us**, **Give it a star on GitHub** and the version. Whoever runs the instance can point **Feedback** elsewhere, or hide it.

Hosts go in at the top right: **Hosting? Sign in**. For a host already signed in, **Continue to my quizzes** is at the top of the page.

## Sign in

How you sign in depends on how the instance was set up. The sign-in page, **Host area**, shows which mode you are in.

### Local mode: the host seat

In local mode there are no accounts. One person at a time holds the **host seat**, and everyone else joins lobbies with a PIN.

1. Open the instance and choose **Sign in**, at the top right.
2. The page shows **Seat free** and **One host at a time here**, or **Held by {name}** when someone else holds it.
3. Type **Your name**.
4. To keep others from using your name, tick **Lock the seat with a passphrase** and type one, 8 characters at least. It is offered ticked when the instance is reached from the internet.
5. In **Keep the seat**, choose how long the seat stays yours: **After 1 hour**, **After 4 hours** (the default), **After 24 hours** or **Never (until I log out)**.
6. Choose **Take the host seat**.

Without a passphrase, your name is your key: typing the same name again, on any device, brings you back as host with **Sign back in**. Anyone who types it gets the seat too, so local mode without a passphrase belongs on a network you trust. With a passphrase, **Sign back in** asks for your name and the passphrase on each new device. The lock ends with the seat.

While you hold the seat, its remaining time shows next to your name. In the menu your name opens, **Extend** renews it for the period you pick, and **Release the seat** gives it back (you stay signed in as a participant, and **Undo** takes it back for a few seconds). The seat is also released when you choose **Log out** or when it expires. When someone else holds the seat, the sign-in page offers **Join a lobby as a participant** instead.

### OIDC mode: sign in with your organisation

In OIDC mode, choose **Sign in** and sign in with your organisation's identity provider. To create and present quizzes, your account needs the **Quiz host** role. There is no seat: any number of hosts can work at the same time.

The role comes from your identity provider, or an administrator of the instance grants it. If you sign in and cannot create a quiz, ask whoever runs your instance for the host role. Participants also sign in before joining, unless the instance allows open access and you choose it when you launch the lobby (see [Start a lobby](/docs/host/start-a-room/)).

## Roles

**My account** shows your roles:

| Role | What it lets you do |
|---|---|
| **Participant** | Join lobbies with a PIN. |
| **Quiz host** | Your own quizzes: create, edit, present and publish them. |
| **Manager** | Read the whole instance and administer it. |

Managing is not hosting: a manager without the **Quiz host** role cannot create, edit or present quizzes. A role cannot be changed from **My account**; see [Accounts and roles](/docs/admin/accounts-and-roles/) for how administrators grant them.

The top bar shows **Quizzes** (with its tabs **My quizzes**, or **All quizzes** for a manager, **Selections**, **Store** and **Themes**), **Sessions** and **Administration** (for managers only). While you have a lobby open, it also shows how many are live; see [Close the lobby](/docs/host/start-a-room/#close-the-lobby). Your name, at its right, opens the account menu: **Appearance**, **Language**, **My account** and **Log out**. See [Language and appearance](/docs/host/language-and-appearance/).

**My account** also holds your **Preferences** (the interface language and, in OIDC mode where open access is allowed, **Participant access at launch**) and **My default lobby settings**, what your next lobbies open with. See [Default settings](/docs/host/start-a-room/#default-settings).

## Start from a sample quiz

QuizDock ships sixteen sample quizzes in English, one per country: **Discover Brazil**, **Discover China**, **Discover Czechia**, **Discover Estonia**, **Discover France**, **Discover Germany**, **Discover India**, **Discover Italy**, **Discover Japan**, **Discover Poland**, **Discover Portugal**, **Discover Russia**, **Discover Spain**, **Discover Taiwan**, **Discover Türkiye** and **Discover the United Kingdom**. Each one uses every question type except **Matching**, with pictures and slides, and every media is credited. They live in **Store**.

1. Open **Quizzes → Store** (or, on an empty **My quizzes**, **Browse the store**).
2. On one of the samples, choose **Install**.
3. An independent copy lands in **My quizzes**, ready to play. Choose **Open** to change it, or **Present** it from **My quizzes**.

An administrator can also add the sample quizzes directly to an account from the administration.

## From your first quiz to your first game

1. In **My quizzes**, choose **New quiz → Blank quiz**. A draft opens with an intro slide and a first question.
2. Write your questions. See [Create a quiz](/docs/host/create-a-quiz/) and [Question types](/docs/host/question-types/).
3. Choose **Mark as ready**. A quiz must be ready to be played.
4. Choose **Present**. A lobby opens with a 6-digit PIN.
5. Choose **Projection window** and move it to the big screen.
6. Players open the address shown on the screen, or scan the QR code, type the PIN and a nickname. See [Invite players](/docs/host/invite-players/).
7. When the players are in, choose **Start the quiz**.

To play several quizzes in a row, line them up in a [selection](/docs/host/selections/) and present it in one go.

For a first test on your own, join from your phone, or from a private window of another browser, as a player. To go through a quiz by yourself, without a lobby, [play it alone](/docs/host/start-a-room/#play-a-quiz-alone).

## Questions

### Can two people host at the same time in local mode?

No. Local mode has one host seat. Others can join lobbies as participants. With an identity provider (OIDC mode) there is no seat and no limit on the number of hosts.

### Is the host seat a security boundary?

Not without a passphrase: anyone who types the seat holder's name gets the seat. Locked by a passphrase, the name alone no longer does, but there is still one seat and no named accounts. For named accounts, the instance needs an identity provider. See [Configure an identity provider](/docs/operator/oidc/).

### Why can't I present, even though I can see the administration?

The **Manager** role administers the instance; it does not include hosting. Ask for the **Quiz host** role as well.
