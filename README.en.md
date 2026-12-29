# all-skills

[العربية](README.md) · [English](README.en.md)

This repo holds 4,627 skills for AI coding agents. They are the skills I kept installing and trying out myself, and I got tired of hunting for them across dozens of different repos, so I put them all in one place. If you use a coding agent and need a ready-made skill for some specific job, there is a decent chance it is already here.

One thing worth knowing up front: the skills are kept exactly as their authors wrote them. I collected and organized them, I did not rewrite them. So quality and style vary from one skill to the next, which is what you would expect from work that came from many different people rather than one author.

## Installing a skill

The quickest way is to install the one skill you need, by its path:

```bash
npx skills add novence974/all-skills/skills/c/clone_ui_verification
```

The path is the skill's first letter followed by its name: `skills/<letter>/<name>`. Try `skills/a/a11y_audit` for an accessibility audit, or `skills/s/seo`, or `skills/f/figma`. Swap in whatever letter and name you are after; the command stays the same.

Why by path? Because this repo is big, over 22,000 files, and cloning all of it for a single skill is slow for no reason. Installing by path fetches just that skill and finishes in seconds. I tested this myself on several skills before writing it down here.

If you would rather do it by hand, copy the skill's folder out of `skills/` into your agent's skills directory. Your agent will pick it up from the `SKILL.md` inside.

## Finding the right skill

Start with [`INDEX.md`](INDEX.md). Every skill is listed there with a short description of what it does. The skills themselves sit under `skills/`, grouped by their first letter, with the ones starting with a digit under `skills/0-9/`. Alphabetical order is not the cleverest way to organize anything, I know, but it keeps every folder small enough for GitHub to display in full, and that mattered more to me than a tidy-looking taxonomy.

Roughly, here is what is inside:

- **Programming and development:** building apps and sites, code review, testing, APIs. See `skills/a/app-builder`
- **Design and interfaces:** pixel-faithful UI cloning, accessibility audits, Figma work. See `skills/c/clone_ui_verification` and `skills/a/a11y_audit`
- **Security:** security audits and penetration testing with the usual tools. See `skills/s/security-audit`
- **Marketing and content:** SEO, copywriting, landing pages. See `skills/s/seo` and `skills/c/copywriting`
- **Games and 3D:** game development, turning images into 3D models. See `skills/g/game-development` and `skills/i/img2threejs`
- **Video and motion:** editing and effects. See `skills/a/after-effects`

There is plenty more besides: data, cloud, automation, productivity. The index is the real reference, not this list.

## A straight word about safety

These skills contain scripts and commands that run on your machine, so do not install one and run it without reading it first. I did check the collection over: every skill has a valid `SKILL.md`, I syntax-checked the scripts without executing them, and I fixed the broken links and missing files I found. But that is not a guarantee that every skill is safe or right for your setup, and I cannot honestly promise that about other people's work.

What I would do, and do myself: read the `SKILL.md` before installing, look at what the skill asks for and what it runs, and try it somewhere disposable the first time. Whatever you run from here is on you.

## Contributing

Found a skill with a missing file, a broken link, or a wrong description in the index? Open an issue with the skill's name and exactly what is wrong, or send a pull request if you already have a fix. One boundary though: I do not edit the skills' own text, because that is their authors' work. Fixes I will take are the ones about the collection, the index, and the links, or a new skill added with its source and license made clear.

## License

The collection itself, and the material I wrote, is under the [MIT License](LICENSE), © 2026 novence974. Each individual skill belongs to its author and stays under its own original license inside its folder; see [`NOTICE.md`](NOTICE.md) for the details. If a skill's license is not clear, do not assume MIT covers it. Ask the original author.
