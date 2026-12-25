# Working on this repo from more than one device

Work moves between Claude Code on a laptop and Claude Code cloud sessions. GitHub is the meeting point. A push to `main` can change the live site.

**This repo is public.** Files, branch names and commit messages can be read by anyone, and stay in the history. Never put handoff notes, business details, client or personal data, passwords or keys in any of them.

## Start of a session ("resume" or "refresh")

1. Run `git status` and `git fetch origin`. If there is no uncommitted work, run `git pull --ff-only`. If there is, or the histories have diverged, stop and ask.
2. Look at the latest commits on `main` and any `wip/` branches.
3. Read the private handoff note. It is in the owner's private status doc; if you can't open it, ask the owner to paste the note.
4. Say in a few lines where things stand and what comes next, before changing anything.

## End of a session ("hand off")

1. List the changed and untracked files. Check them for passwords, keys and private data, and leave out anything that has them.
2. Commit finished work the usual way, with a plain message about the change to the site. Put unfinished work on a branch named `wip/<topic>`, never on `main`. If unfinished work is confidential, don't push it: ask first.
3. Push, then confirm that `git status` is clean and the remote has the commit.
4. Show the handoff note below **in the chat only**, for the private status doc. Update that doc directly only if you can open it.

```
Handoff:
Asked for: <what the owner asked for this session>
Done: <what changed>
Not finished: <what is left, and the branch it is on>
Decisions: <what was decided>
Needs the owner: <questions or approvals>
Next: <the first thing to do on resuming>
Only on this device: <files or folders not in GitHub, or none>
```
