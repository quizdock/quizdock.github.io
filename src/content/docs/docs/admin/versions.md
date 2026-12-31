---
title: Versions
description: "The versions page of the QuizDock administration: the update that waits and its command, the version installed, going back with the restore points, and the notes of every release."
sidebar:
  order: 10
---

**Administration → Versions** holds everything about the version of QuizDock: the update that waits, the version installed, the way back, and the notes of every release. Any administrator can read it. The web installs nothing: the upgrade is the operator's job.

## The update

When a newer stable release is out, a dot shows on the **Versions** tab, whatever the page. The page then opens on the release available: its number, its date, how many versions behind you are, its short announcement when its notes open with one, the `quizdock` script's command, and **Before upgrading**, from the notes of every release you skip. The command runs on the server, in the instance's folder:

```sh
./quizdock upgrade <version>
```

**Installed another way?** opens the steps [without the script](/docs/operator/upgrade/#installed-another-way): Compose, `docker run`, Portainer, Render.

### A security fix

When one of the releases since yours has a **Security** section in its notes, a notice also shows above every page of the administration: "QuizDock X is available, with a security fix · 3 versions behind · 7 fixes". It counts the fixes listed in the notes of every release since yours. **See the update** opens the Versions page. **Hide until the next version** hides the notice in this browser only.

## The version installed

The **Installed** card gives the version running, and how it compares with the latest stable release:

| The card says | Meaning |
|---|---|
| "The latest stable release" | Up to date. |
| "Update check off (UPDATE_CHECK)" | The check is turned off, for example by the offline answer of the [quick setup](/docs/admin/presets/). |
| "GitHub did not answer: the latest version is unknown" | The server could not reach GitHub. It tries again an hour later. |
| "A development build: not compared" | A build without a release version, made from the source code. |
| "No stable release published yet" | GitHub lists no stable release. |

"Last checked …" says when the server last asked.

With `UPDATE_CHECK` on (the default), the server asks GitHub (`api.github.com`) for the releases and their notes once a day at most, an hour later after a failure, and once more after an upgrade. GitHub sees the server's IP address and the version running; nothing else is sent.

## Go back

The **Go back** card says how to take the instance back to an earlier release, through a [restore point](#restore-points). Choose the **Release**: the card gives the command to run on the server, in the instance's folder, what it does, and what was entered since that point was taken and would be lost (quizzes changed, sessions played, accounts created, media uploaded; approximate counts):

```sh
./quizdock rollback <version>
```

Without a version, the command goes back to the release before the one running. The administration starts nothing. **How to go back** opens every step. See [Go back to an earlier release](/docs/operator/upgrade/#go-back-to-an-earlier-release).

## Restore points

With `QUIZDOCK_RESTORE_POINTS` above `0` in `.env`, each upgrade that changes the release keeps the database, media and store as they were. It is `0` by default: the **Go back** card then says that no restore points are kept. The standalone image keeps none.

The **Restore points** card lists them: the release each one goes back to, when it was taken, its size, and **Its own** share, the rest being files it shares with another point. A bar compares them with the disk.

| Button | What it does |
|---|---|
| **Download** | One `.zip` archive, signed by this instance, without the `.env` file. It holds the whole database: keep it where only administrators reach it. |
| **Delete** | Deletes the point, after a confirmation that says when it is the only way back to its release. |
| **Upload a restore point** | Takes back an archive downloaded here, unchanged. Refused if another instance signed it, or if the disk lacks the room. An archive over 256 MB is too large for the browser: the operator extracts it into `backups/restore-points/` on the server. |

The three need `ADMIN_WEB_SCOPE=write`, and the administration token in local mode. Each is recorded in the [audit](/docs/admin/audit/). The administration never makes a restore point: only an upgrade does.

## Release notes

Every stable release, the latest first, each folded behind its number, its date and its announcement. The one installed is marked and open; those that came after it are open too, in colour, and say **Available**. **Older versions** lists the others. The notes are those published on GitHub, in English.

With `UPDATE_CHECK=false`, or when GitHub did not answer, the list gives way to a link to GitHub.
