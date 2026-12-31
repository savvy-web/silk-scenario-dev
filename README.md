# silk-scenario-dev

Silk scenario test repository: one package, pull requests into `dev` and a dry-run release from `main`.

Changes go into `dev` by pull request, `dev` is then pushed to `main`, and the release pull request is made from there. Merging that one publishes nothing: the publish is a dry run.

The Silk scenario runner in [savvy-web/silk](https://github.com/savvy-web/silk/tree/dev/integration) opens pull requests here and checks what the staging Savvy Web bot reports. Everything in this repository is test content.

The welcome is the first feature the bot promotes, with its tests.

A commit can reach `main` while an update runs on `dev`; the update goes on.

A promotion moves `main` to the commit `dev` is at.

## Promotion

The bot moves `dev` to `main` once a person approves its pull request.

A whisper waits on `dev` while a release is made.

The tests of the greeting are few.
