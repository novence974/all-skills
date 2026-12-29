# The Complete Skills Library — 4,627 Ready-to-Use Skills

[العربية](README.md) · [English](README.en.md)

**Every skill you need, in one place.** I put every skill I have installed into this repo: 4,627 of them, sorted alphabetically. Each one gets its own folder with all its files and its explanation, so you don't have to hunt around.

All of these skills are composable and open to further development: take any skill, build on it, adapt it, and grow it to fit what you need, or combine several skills together in one workflow.

I built the collection on 2026-12-26. It holds 22,273 files including each skill explanation and runs about 135.9 MB before compression.

An open-source library of AI agent skills: programming, web and app development, UI/UX design, cybersecurity and penetration testing, data analysis and machine learning, automation, marketing and content writing, games and 3D, cloud and DevOps, and much more. Every skill is ready to copy and use with your agent, with Arabic and English explanations.

## What's in here?

Start with `INDEX.md` if you're looking for a specific skill. It's sorted, and next to each skill you'll find its title, what it does, and how many files it has.

The skills are grouped inside `skills/` by their first letter: `skills/<letter>/<name>/`, with skills starting with a digit under `skills/0-9/`. I grouped them this way so every folder shows in full instead of hiding entries: each letter holds fewer than a thousand skills, so all of them are visible with nothing missing. Inside each folder there's a `SKILL.md` with the full explanation and usage steps, a `skill.yaml` with the registration data, and an `EXPLANATION-ar.md` with an Arabic explanation and a list of the skill's files. Everything else, references, scripts, examples, and assets, is there as it came.

## Using them

Install a single skill directly by its path — the fastest route, since it does not download the whole repository:

```bash
npx skills add novence974/all-skills/skills/c/clone_ui_verification
```

Swap in the letter and skill name you need: `skills/<letter>/<name>`. Or copy the skill's folder, from its letter folder, into your agent's skills directory. Want the whole set? Copy `skills/` as it is, but note the repository is large (over 22,000 files), so cloning it in full takes a while. Your agent picks each skill up from its `SKILL.md` and `skill.yaml`.

## Before you run anything

Check any skill yourself before you use it or run it on your machine or your accounts. Read its `SKILL.md`, see what it needs and what it does, and try it somewhere safe the first time. I'm not responsible for any damage or problem that comes from using a skill in this collection, whether that's wrong information, a script that doesn't suit your setup, or an external connection you didn't notice. You use them at your own risk.

## License

The full license is in [`LICENSE`](LICENSE). The compilation and original material are MIT © 2026 novence974. Every third-party skill keeps its own original license and attribution inside its folder, unchanged.
