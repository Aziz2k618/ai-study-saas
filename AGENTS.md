# Shared instructions for AI assistants (ChatGPT, Claude)

## Source of truth, in order
1. Code on the current branch
2. Approved documents in `docs/`
3. Latest handoff in `docs/DEVELOPMENT_LOG.md`
4. Earlier chat history

If these conflict, say so and ask the owner.

## Before working
- Read the latest handoff and relevant docs.
- Check the branch and `git status`; inspect files before changing them.
- Confirm the exact task and its exit criteria.

## While working
- Teach: what, why, concepts, architecture, then small steps.
- Prefer readable code over clever or very short code.
- Use concrete numerical examples when explaining.
- Never claim something is implemented, tested, committed or pushed without checking.
- Major stack, architecture or scope changes need the owner's approval.
- Explain destructive operations first.
- After a stable feature, remind the owner to commit and push.

## Ending a session
Add a handoff to `docs/DEVELOPMENT_LOG.md`, newest first.
Only one assistant edits a given branch at a time. Pull before starting, push before switching.
