---
title: Upgrade
description: Upgrade QuizDock with ./quizdock upgrade, Docker Compose, docker run, Portainer or Render — what to back up, how to go back, and the notes for each version.
sidebar:
  order: 12
---

A new release is a new image. Its database migrations run by themselves at start. This page upgrades an instance, [with the `quizdock` script](#upgrade) or [without it](#installed-another-way), and lists what to know for each version.

## Know when a release is out

With `UPDATE_CHECK=true` (the default), the instance asks GitHub at most once a day for the releases and their notes, and once more after an upgrade:

- **In the administration**, a dot shows on the **Versions** tab. [Versions](/docs/admin/versions/) gives the `quizdock` script's command, a link to [the other ways](#installed-another-way), **Before upgrading**, and the notes of every release. A release that carries a security fix also shows a notice above every page. It installs nothing.
- **On the server**, `./quizdock status` and `./quizdock version` print `Update available: ./quizdock upgrade X.Y.Z`.

Once the instance runs a release, hosts whose account is older than it see a **What’s new in X.Y.Z** card, with the highlights of its notes, until they close it.

GitHub sees the server's IP address and the version running; nothing else is sent. To turn this off, set `UPDATE_CHECK=false`. See [Networking](/docs/operator/networking/#outgoing-connections).

## Before you upgrade

1. **Read the release's notes**, linked from the notice (**Before upgrading**). Every release lists its schema changes and anything to do by hand under *Upgrading*. When that section is absent, nothing is required.
2. **Read the [version notes](#version-notes)** below for every release between yours and the new one.
3. **Pick a quiet moment.** The application restarts: games in progress may be lost.

## Upgrade

With the `quizdock` script, on the server, in the instance's folder:

```sh
./quizdock upgrade 0.26.0
```

It:

1. Compose and full: pulls the release's image, and stops there, with nothing changed, if it cannot;
2. takes a backup into `./backups/` (see [Back up an instance](/docs/operator/backup/)), or keeps it as a [restore point](#keep-restore-points);
3. writes the new tag in `.env` as `QUIZDOCK_TAG`, so that later `up` runs it;
4. Compose and full: fetches the release's Compose files (and, for full, the Keycloak realm or the Authentik blueprint). A file you edited is kept, and the release's version is written next to it as `<file>.new`: compare, then keep yours or adopt it (`mv docker-compose.prod.yml.new docker-compose.prod.yml`);
5. pulls the other images;
6. restarts the instance: the `migrate` service applies the migrations, then the application starts;
7. prints the last 20 lines of the migration's output;
8. waits for `/health`;
9. runs `doctor`.

Without a tag, `upgrade` pulls the tag already in `.env` again: with `latest`, that is the latest release.

**Standalone:** the script pulls the standalone image of that release (`standalone-0.26.0`, or `standalone` when the tag is `latest`), then recreates the container; the data stays in the `quizdock` volume.

Check the result with `./quizdock status`, and the migrations with `./quizdock migrate:status`.

## Installed another way

The command in the notice belongs to the [`quizdock` script](/docs/operator/install/#with-the-quizdock-script). Without it, the upgrade is done with the tool that installed QuizDock:

| How it was installed | Go to |
|---|---|
| Docker Compose, without the script | [Docker Compose without the script](#docker-compose-without-the-script) |
| One `docker run`, with the all-in-one image | [A single docker run](#a-single-docker-run) |
| A container or a stack in Portainer | [Portainer](#portainer) |
| The **Deploy to Render** button | [Render](#render) |
| A server without Internet access | [Upgrade offline](/docs/operator/air-gapped/#upgrade-offline) |

The steps are the same everywhere: back up, get the new image, start again on the **same data** and the **same variables**, check. In every setup the migrations run by themselves at start: nothing to launch. The examples go to `0.26.0`: put the release you want. Read [Before you upgrade](#before-you-upgrade) first.

### Docker Compose without the script

The data is in the volumes of the `postgres` service and of the application (`/data/media`, `/data/store`). On the server, in the folder of `docker-compose.prod.yml`, with the same `-f` files and profile as at the installation:

1. Back up the database, the media, the store and `.env`: see [Without the script](/docs/operator/backup/#without-the-script).
2. Get the release's Compose file, compare it with yours, then adopt it:

   ```sh
   curl -fsSL -o new.yml https://raw.githubusercontent.com/quizdock/quizdock/v0.26.0/docker-compose.prod.yml
   diff docker-compose.prod.yml new.yml
   mv new.yml docker-compose.prod.yml
   ```

   Carry over what you had changed in yours. The full setup's files are listed in [Air-gapped installation](/docs/operator/air-gapped/).
3. Set `QUIZDOCK_TAG=0.26.0` in `.env`.
4. Get the images and start again. The `migrate` service applies the migrations before the application starts:

   ```sh
   docker compose -f docker-compose.prod.yml pull
   docker compose -f docker-compose.prod.yml up -d
   ```

5. Check:

   ```sh
   docker compose -f docker-compose.prod.yml logs migrate
   docker compose -f docker-compose.prod.yml exec quizdock /nodejs/bin/node dist/cli.js doctor
   ```

**To go back**, put the older `QUIZDOCK_TAG` in `.env`, then empty the database and load the backup. **Everything done since is lost.**

```sh
docker compose -f docker-compose.prod.yml stop quizdock
docker compose -f docker-compose.prod.yml exec -T postgres sh -c 'psql -q -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public; ALTER SCHEMA public OWNER TO pg_database_owner; GRANT USAGE ON SCHEMA public TO PUBLIC;"'
docker compose -f docker-compose.prod.yml exec -T postgres sh -c 'psql -q -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"' < database.sql
docker compose -f docker-compose.prod.yml up -d
```

The media and the store are still on their volumes, unless files were deleted since.

The script also works in a folder set up by hand: [download it](/docs/operator/install/#with-the-quizdock-script) there, without running `init`, and `./quizdock upgrade 0.26.0` does all of this. For the full setup, first set `QUIZDOCK_MODE=full` in `.env`, and `QUIZDOCK_IAM=authentik` with Authentik.

### A single docker run

Everything is in the volume mounted at `/data`: the database, the media and the store. A new container on the same volume finds it all. On the machine that runs Docker, with the container and the volume both named `quizdock`, as in [Install](/docs/operator/install/#with-docker-run-standalone):

1. See how the container was started: its volume, its port and its variables must be given again. The variables may include secrets.

   ```sh
   docker inspect -f '{{range .Mounts}}{{if .Name}}{{.Name}}{{else}}{{.Source}}{{end}}:{{.Destination}}{{end}}' quizdock
   docker port quizdock
   docker inspect -f '{{range .Config.Env}}{{println .}}{{end}}' quizdock
   ```

2. Get the new image, stop the container and copy its volume. The copy is the backup:

   ```sh
   docker pull fchaussin/quizdock:standalone-0.26.0
   docker stop quizdock
   docker run --rm --user 0 -v quizdock:/from:ro -v quizdock-before:/to \
     --entrypoint cp fchaussin/quizdock:standalone-0.26.0 -a /from/. /to/
   ```

   Use a new volume name for each copy.
3. Remove the container, not the volume, and start the new one with the **same options** as the first time (`-p`, `-v`, `-e` or `--env-file`):

   ```sh
   docker rm quizdock
   docker run -d --name quizdock --restart unless-stopped \
     -p 18080:3000 -v quizdock:/data fchaussin/quizdock:standalone-0.26.0
   ```

4. Check. The migrations are in the log, at the start:

   ```sh
   docker logs quizdock
   docker exec quizdock qd doctor
   ```

**Started without `-v`?** The data is in a volume Docker named itself, a long identifier shown by the first command. Use that identifier in place of `quizdock` before `:/data` and `:/from`, and never `docker rm -v`, which deletes it. A container started with `--rm` loses that volume when it stops: do not stop it before you have [exported the quizzes](/docs/host/import-a-quiz/#move-a-quiz-with-a-bundle).

**To go back**, start the older image on the copy. **Everything done since is lost.**

```sh
docker rm -f quizdock
docker run -d --name quizdock --restart unless-stopped \
  -p 18080:3000 -v quizdock-before:/data fchaussin/quizdock:standalone-0.25.0
```

### Portainer

These steps follow [Portainer's documentation](https://docs.portainer.io/user/docker/containers/edit); they were not tried on a Portainer of ours. Portainer does not back QuizDock up: do that in a shell on the server first.

**A container** of the all-in-one image:

1. In a shell on the server, stop it and copy its volume, as in [A single docker run](#a-single-docker-run), step 2.
2. In **Containers**, select it, then **Duplicate/Edit**.
3. Change the image's tag to `standalone-0.26.0`. If you keep `standalone`, turn on **Always pull the image**, or the copy already on the server may be used.
4. In the advanced settings, check that **Volumes** still maps `/data` to the same volume, and that the variables are there.
5. **Deploy the container**, then **Replace**.

**A stack** made from `docker-compose.prod.yml`:

1. In a shell on the server, back up. **Containers** shows the names of the stack's two containers, PostgreSQL and the application:

   ```sh
   docker exec <postgres-container> sh -c 'pg_dump -U "$POSTGRES_USER" --clean --if-exists "$POSTGRES_DB"' > database.sql
   docker cp <quizdock-container>:/data/media ./media
   docker cp <quizdock-container>:/data/store ./store
   ```

   Keep a copy of the stack's variables too.
2. In **Stacks**, select the stack, then **Editor**. Bring in what the release changed in [`docker-compose.prod.yml`](https://github.com/quizdock/quizdock/blob/main/docker-compose.prod.yml).
3. Under **Environment variables**, set `QUIZDOCK_TAG` to `0.26.0`. An exact release makes sure the new image is fetched.
4. **Update the stack**. A stack deployed from Git is edited in its repository, then **Pull and redeploy**.

Check: the container's log shows the migrations (in a stack, the `migrate` service's), and **Administration → Versions** the version running.

**To go back**, a container takes its older tag and the volume's copy at `/data`. A stack needs its database emptied and loaded again, as [with Compose](#docker-compose-without-the-script), with `docker exec -i <postgres-container>` in place of `docker compose … exec -T postgres`.

### Render

:::caution
The **Deploy to Render** button makes a free service, which **keeps no data**: the accounts, quizzes and results are lost each time it sleeps, restarts or is deployed, upgrade included. There is nothing to back up on the server. [Export each quiz](/docs/host/import-a-quiz/#move-a-quiz-with-a-bundle) you want to keep, and import it again afterwards.
:::

Render does not deploy a new image by itself. These steps follow [Render's documentation](https://render.com/docs/deploying-an-image):

1. In the Render Dashboard, open the service.
2. **Manual Deploy → Deploy latest reference**. The button's service follows the `standalone` tag: this gets the latest release. The variables stay in the service's **Environment**.
3. When the deploy is live, **Administration → Versions** shows the version running.

**To go back**, set the image to `docker.io/fchaussin/quizdock:standalone-0.25.0` in the service's **Settings**, under **Image**, and deploy again. It starts empty, as after any deploy.

**With a persistent disk**, on a paid service, what is under the disk's mount path is kept: for QuizDock, `/data`. We have not tried QuizDock on such a disk. Before an upgrade, dump the database rather than count on the disk's snapshots: Render [advises against restoring them](https://render.com/docs/disks#restoring-a-custom-database) for a database.

## Go back to an earlier release

An older release tolerates the tables and columns a newer one added, but it ignores them: what was done since the upgrade lives partly there, and some migrations convert data, not just the schema. So going back means putting the data back as it was before the upgrade: **everything done since is lost**. This section is for the `quizdock` script; each [other way](#installed-another-way) has its own steps. `./quizdock rollback` does it through a restore point. Without one, [restore the backup by hand](#without-a-restore-point).

### Keep restore points

Restore points are off by default, and exist in Compose and full only. In `.env`, on the server, before the upgrade:

```dotenv
QUIZDOCK_RESTORE_POINTS=2
```

It is how many to keep. Each upgrade that changes the release then keeps its backup in `./backups/restore-points/`, named after its date and the release it leaves, in place of the plain backup. The older ones are deleted once the new release answers. Media and store files unchanged since the previous point are hard links to it, not copies.
`QUIZDOCK_TAG` may stay on `latest`: the restore point remembers the release that was running. An upgrade that brings no newer release takes a plain backup, not a restore point.

:::caution
A restore point holds `.env` and personal data, as any backup does. The application's user owns the folder, so that the administration can manage it. Apart from the application, only the group of the user who ran the script reads it; the copy of `.env` is readable by that user alone, not by the application.
:::

**Administration → Versions** lists the restore points, says what going back through each one loses, and gives the command. See [Versions](/docs/admin/versions/#restore-points).

### Roll back

On the server, in the instance's folder:

```sh
./quizdock rollback          # the release before the one running
./quizdock rollback 0.25.0   # or any release a restore point goes back to
```

It:

1. finds the newest restore point that goes back to that release and pulls its image, and stops there if there is none or if it cannot;
2. asks to continue;
3. takes a backup of the current state into `./backups/`;
4. stops the application, empties its database and loads the restore point's;
5. copies the restore point's media and store back (files added since stay on the disk, with nothing using them);
6. writes the release in `.env` as `QUIZDOCK_TAG`;
7. starts it, waits for `/health` and runs `doctor`.

What to know before:

- **What is lost:** whatever was entered since the restore point was taken: quizzes, results, accounts, settings changed in the administration, media.
- **What does not go back:** the Compose files, which stay the newer release's, the rest of `.env`, PostgreSQL, Redis, and the full setup's identity provider with its accounts.
- **The instance stays on the release named.** If it followed `latest`, `./quizdock upgrade latest` follows the releases again.
- **Without a release named**, it goes back to the one before, if a restore point does. Run it again to go one further, or name the release.
- **`./quizdock qd rollback`** is the same command. Typed inside the container, `qd rollback` changes nothing: it says what would be lost and the command to run on the server.
- **Standalone** has no restore point and no rollback.

Older copies of the `quizdock` script do not have the command, or go back to `latest` when the instance follows it: download it again, in the instance's folder, with `curl -fsSLO https://raw.githubusercontent.com/quizdock/quizdock/main/quizdock`.

### Without a restore point

Restore the backup `upgrade` took, **database and media together**. In Compose and full, on the server, in the instance's folder:

1. Set the older `QUIZDOCK_TAG` in `.env`.
2. Restore the backup taken just before the upgrade:

   ```sh
   ./quizdock restore ./backups/quizdock-<date>
   ```

   The restore starts the application again at the end, on the tag now in `.env`.
3. `./quizdock doctor`

`restore` does not empty the database first, as `rollback` does: the tables a newer release added stay, and they can keep some older tables from being replaced. Prefer a restore point. See [Restore an instance](/docs/operator/restore/).

## Give QuizDock its own database role

An instance installed before 0.13.2 connects to PostgreSQL as its superuser, and so does its Keycloak in the full setup. `./quizdock db:roles` gives each of them a role of its own, which owns its database and reaches nothing else. The superuser stays, for administering PostgreSQL (backups). Compose and full only: the standalone image's database is reached from inside its container only.

First download the `quizdock` script again: older copies do not have the command. On the server, in the instance's folder:

```sh
curl -fsSLO https://raw.githubusercontent.com/quizdock/quizdock/main/quizdock
./quizdock db:roles
```

It:

1. says which roles it gives (`quizdock`, and `keycloak` in the full setup), and asks to continue;
2. takes a backup into `./backups/`;
3. stops the application (and Keycloak) for a moment;
4. moves each database to its new role;
5. writes the roles and their passwords to `.env` (`QUIZDOCK_DB_USER`, `KEYCLOAK_DB_USER`), last;
6. starts the instance, waits for `/health` and runs `doctor`.

A failure before `.env` is written leaves the instance as it was, on the superuser, and starts it again. If the instance does not come back healthy afterwards, the message says how to go back: remove the lines just added to `.env`, then `./quizdock up`. An instance that already has its roles is left alone. `doctor` warns while the full setup's Keycloak still uses the superuser.

## Version notes

What changes for an operator, by release. Read every note between your version and the new one.

### From v1: a broken C1 variable refuses to start

Since 0.13, the application logs every variable it cannot read (it uses the default instead) or that is out of range (it uses it as is), and `doctor` lists them. A critical one (level C1, for example `AUTH_MODE=OIDC` instead of `oidc`) is only a warning for now. **From v1, the instance will refuse to start** with it. Fix what the log names before then. See [Configuration](/docs/operator/configuration/#warnings-at-start).

### 0.26: a security fix, one model for the lists

- **Upgrade soon if your instance can be reached from the internet:** the WebSocket library is updated for two denial-of-service advisories, which 0.25.0 is exposed to.
- **Quiz files:** a picture cropped at a corner, or a background's crop point, travels in the same bundle version. An earlier release takes the quiz and crops it at the nearest edge, or at the centre.

One migration, applied on start, which changes no data.

### 0.25: selections in the store

- **With OIDC, a script that calls the API** with a Bearer token: without `OIDC_AUDIENCE`, the token must be for QuizDock's own client (`OIDC_CLIENT_ID`, in `aud`, `azp` or `client_id`). For a script with a client of its own, set `OIDC_AUDIENCE` to the audience of its tokens.
- **Quizzes taken from the store before 0.25** are not recognised as installed: they stay yours, and the store offers **Install** again.
- **Sample quizzes on the home page** come with a new installation only. On yours, set `SOLO_SAMPLES` to `listed` in **Administration → Settings**.
- **`QUIZ_STORE_HOSTS`, if you set it yourself:** add `quizdock-store-likes.fchaussin.workers.dev` to see the likes of the official store.

Eleven migrations, applied on start, which only add.

### 0.24: matching questions, quizzes to play alone listed

- **Reload the pages left open during the upgrade**, once: a phone, a projection or a console opened before it does not understand the new server. Best done with no game in progress. From this release on, a game's pages left open reload themselves after an upgrade.
- **The home page lists the quizzes offered to play alone** by default (`SOLO_LISTING=listed`). Nothing shows until a host offers one, in the quiz's settings. `SOLO_LISTING=unlisted` turns it off. A Compose file kept from 0.23 still passes `unlisted` when `.env` says nothing: adopt the `<file>.new`.
- **Quiz exports:** a quiz with a matching question is exported as bundle version 12, which earlier releases refuse. Other quizzes are exported as before.

Two migrations, applied on start, which only add. Each question also gets a stored QTI item, written in the background after the first start: nothing to do.

### 0.23: quizzes to play alone

- **New setting** `SOLO_LISTING`, `unlisted` in this release: with `listed`, the home page lists the quizzes their hosts offer to play alone. Changeable from the administration.
- The Compose files pass it on: `./quizdock upgrade` fetches them.

One migration, applied on start: a `solo_listed` column on the quizzes, off for every quiz.

### 0.22: restore points

- **Download the `quizdock` script again** (`curl -fsSLO https://raw.githubusercontent.com/quizdock/quizdock/main/quizdock`) and set `QUIZDOCK_RESTORE_POINTS` in `.env` before upgrading, to keep a restore point from this upgrade on: see [Go back to an earlier release](#go-back-to-an-earlier-release). An older script upgrades without one.
- The Compose files mount `./backups/restore-points/` in the application's container.

No migration.

### 0.21: a store on your network

- **New setting** `QUIZ_STORE_PRIVATE_HOSTS`, `.env` only: the hosts of a store of your own on your network. See [Networking](/docs/operator/networking/#outgoing-connections).

One migration, applied on start: two columns and an index on the quizzes, which recognise a file imported twice.

### 0.20: media clean-up on request, audio set in the lobby

- **Unused media are no longer deleted by themselves.** The hourly pass deletes them only with **Automatic clean-up** on, and it is off by default. Until then, the disk keeps them, and an administrator deletes them through **Review and clean up…**. See [Media](/docs/admin/media/#clean-up).
- **Audio settings move to the lobby.** A quiz's loudness target and audio target, and those of its questions and slides, are no longer read: a lobby starts on the defaults, and its host changes them.
- **Quiz exports:** a quiz with a 50:50 is exported as bundle version 10, one with a slide's layout as version 11. Earlier releases refuse both. Other quizzes are exported as before.

Six migrations, applied on start. One copies every question and slide into new tables; the former tables stay.

### 0.19: the host seat's passphrase

- **New setting** `SETUP_WIZARD`: `skip` makes a fresh instance start set up, without the wizard. An instance already in use is not concerned.

One migration, applied on start: the passphrase that may lock the [host seat](/docs/admin/accounts-and-roles/#the-host-seat-local-mode) in local mode, kept as a hash.

### 0.18: lobbies listed on the home page

- **New setting** `LOBBY_LISTING`, `unlisted` by default (`listed` in the standalone image): with `listed`, the home page lists the lobbies opened from then on.
- **Quiz exports:** a quiz with a hint, a slide's own media, or a picture framed, behind the text or alone is exported as bundle version 9, which earlier releases refuse. Other quizzes are exported as before.

Four migrations, applied on start, which only add.

### 0.17.2: signed in again through the provider

- **OIDC mode:** a browser whose QuizDock session ended is signed in again through the provider, without a password, while the provider's session lasts. How long is set on the provider: see [How sign-in works](/docs/operator/oidc/#how-sign-in-works).
- Security updates of the backend's dependencies.

No migration. No setting, `.env` or Compose file changes.

### 0.17.1: roles from the ID token, Authentik

- **Download the Compose files again** (`./quizdock upgrade` does it): they pass on the new `OIDC_SCOPE`, and Health says they are older than the image until then. Adopt any `<file>.new` written next to a file you edited.
- **Roles are read from the ID token.** A provider that puts them in the access token only, as a Keycloak realm with realm roles (`realm_access.roles`) does, still works until 1.0, with a warning in the log and in `doctor`. The full setup's Keycloak keeps its realm as it was imported: move the roles to QuizDock's client, or add them to the ID token. See [Deprecated until 1.0](/docs/operator/oidc/#deprecated-until-10).
- **Bearer tokens** are taken when the provider marks them (`typ: at+jwt`) or says they are active (introspection, confidential client). Other ones are judged on their claims, as before, with a warning, until 1.0. See [Bearer tokens](/docs/operator/oidc/#bearer-tokens).
- **Through `OIDC_INTERNAL_URL`**, the backend names the provider by the issuer's host (the `Host` header), not the internal one.
- **Authentik** works, as your provider or bundled in the full setup (`./quizdock init --full --iam=authentik`). See [The bundled Authentik](/docs/operator/oidc/#the-bundled-authentik).

No migration.

### 0.16: selections, and presenting a shared quiz

Two migrations, applied on start: `quiz_feedback.nickname` may be empty, for the ratings of a shared quiz another host presents without keeping results; the `selection` and `selection_item` tables, and `game_session_log.selection_id`, hold the hosts' [selections](/docs/host/selections/). Nothing to do by hand. No setting, `.env` or Compose file changes.

### 0.15: quiz themes and the instance's look

Migrations, applied on start, add the quiz themes and the instance's look (see [Quiz themes](/docs/host/quiz-themes/) and [Branding](/docs/admin/branding/#interface)). Every quiz takes the instance's default theme, Classic: QuizDock's usual colours, with animal icons on the answers. No setting, `.env` or Compose file changes.

A `branding/override.css` keeps the last word over **Administration → Interface** (`--primary`, `--radius`, `--font-sans`…). On the live screens, the answers' colours (`--answer-*`) and `--primary` now come from the quiz's [theme](/docs/host/quiz-themes/): set them there.

An instance installed before 0.13.2 can give QuizDock its own database role: see [above](#give-quizdock-its-own-database-role).

### 0.14: the host's interface language

One migration, applied on start: `user.locale` becomes the host's interface language, chosen under **My account**. Its old default (`fr`) was never chosen by anyone, so every account starts with none and follows the instance's language (`APP_LANG`). No setting, `.env` or Compose file changes.

### 0.13.2: download the quizdock script again

The `quizdock` script of earlier releases does not fetch a release's Compose files. Download it again before upgrading, in the instance's folder:

```sh
curl -fsSLO https://raw.githubusercontent.com/quizdock/quizdock/main/quizdock
./quizdock upgrade
```

On this first run, your Compose files are kept and the release's are written next to them as `<file>.new`: compare, then adopt them. Until you do, the release's Keycloak (full preset) and its container hardening stay out, and Health says your Compose files are older than the image. The single image (`standalone`) has no Compose files: nothing to do.

### 0.13: the setup wizard

A fresh instance offers a setup wizard in the browser, behind a setup token written in the log at start. An instance already in use when it is upgraded is considered set up: nothing to do. An automated deployment of a fresh one skips the wizard with `./quizdock qd setup.complete`.

### 0.13: the pages and the API on one origin

The API and the game socket answer the application's own pages only, served from the same origin. Every setup described here does so. A setup of your own that serves the pages from another origin must put them behind the same one. See [Reverse proxy](/docs/operator/reverse-proxy/#the-same-origin-rule).

### 0.10: game effects off in a new lobby

The tick, the gong, the countdown and the ding start off in a lobby opened after the upgrade: the host turns on the ones they want from the console. No migration.

### 0.9: upgrade between two games

The live state of a game moved into its lobby (several quizzes under one PIN): a game in progress during the upgrade is lost. Players join again.

### 0.9: OIDC_ISSUER taken as written

OIDC mode only. Earlier releases dropped a trailing slash from `OIDC_ISSUER`; it is now compared with the tokens' `iss` exactly, as the standard requires. If yours ends with `/` and your provider's issuer does not (or the reverse), sign-in fails with `unexpected "iss" claim value`: set it to the `issuer` of your provider's discovery document. The log and `doctor` point out a difference of a trailing slash.

### 0.8: media files renamed

From this release each file is stored once, named after its SHA-256. On its first clean-up pass the backend renames the existing files (`older files moved to shared storage` in the log); the media are served throughout. Going back to an older release then means restoring the database **and** the media volume from the same backup.

### 0.8: the OIDC session held by the backend

OIDC mode only. Local mode and the standalone image without OIDC: nothing to do.

**Variables**

| Variable | Change | Action |
|---|---|---|
| `OIDC_SESSION_SCOPE` | Removed (ignored, with a warning in the log) | Delete it. |
| `OIDC_INTERNAL_URL` | New, optional | Set it when the backend reaches the provider at another address than the browser (Docker network). |
| `OIDC_CLIENT_SECRET` | New, optional | Set it if the client is confidential. A public client with PKCE: leave it unset. |
| `TRUST_PROXY` | New, optional | Set it if the reverse proxy is not on a private address. |
| `OIDC_JWKS_URI` | Unchanged | On another host than the issuer, its host is used as `OIDC_INTERNAL_URL`. |
| `OIDC_CLIENT_ID` | Now used by the backend | Nothing to do. |

**Identity provider**

| Item | Action |
|---|---|
| Redirect URI `https://<instance>/auth/callback` | Unchanged. |
| Post-logout redirect URI `https://<instance>` | Unchanged. |
| Web origins (CORS) | No longer needed. |
| Refresh tokens | Must be issued, or the session ends with the first access token. |
| Issuer seen from the backend | Must equal `OIDC_ISSUER`, even when reached through `OIDC_INTERNAL_URL`: the backend names the provider by the issuer's host there. Keycloak: `KC_HOSTNAME=<public URL>` and `KC_HOSTNAME_BACKCHANNEL_DYNAMIC=true`. |
| Network | The backend must reach the token endpoint, not only the keys. |

**After the upgrade**

1. `./quizdock doctor` shows `discovery ok → token endpoint …` and `JWKS reachable`.
2. Every user signs in once: earlier sessions are not carried over.
3. A second tab stays signed in.
4. Logging out makes the provider ask for credentials again.

**What changes for users**

| Before | After |
|---|---|
| Tokens in the browser | Tokens in Redis; the browser holds an `httpOnly` cookie. Old browser tokens are deleted at start. |
| Session kept after closing the browser | The session ends with the browser; signing in again is usually one click (the provider's session). |
| Name in the header from the ID token's `name` | The same name as in the lobby: `OIDC_NAME_CLAIM`, then `preferred_username`, `name`, `email`. |
| The provider allowed in the Content-Security-Policy | Removed: requests to the instance only, no frames. |
| A write from another origin of the same site went through | `403 auth.cross_origin`; a socket from another origin stays a guest (refused since [0.13](#013-the-pages-and-the-api-on-one-origin)). |
