#!/usr/bin/env python3
"""Check that this skill folder is complete and well formed.

Usage: python3 scripts/skill_contract_check.py [skill-dir]
Defaults to the skill folder that contains this script.
Exits 0 when the contract holds, 1 with a list of problems otherwise.
"""
import os, re, sys

def main():
    here = os.path.dirname(os.path.abspath(__file__))
    root = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.dirname(here)
    problems = []
    skill_md = os.path.join(root, "SKILL.md")
    if not os.path.isfile(skill_md):
        problems.append("SKILL.md is missing")
        text = ""
    else:
        text = open(skill_md, encoding="utf-8", errors="replace").read()
        if not text.strip():
            problems.append("SKILL.md is empty")
    m = re.match(r"^---\n(.*?)\n---", text, re.S)
    if not m:
        problems.append("SKILL.md has no YAML frontmatter")
    else:
        for field in ("name", "description"):
            if not re.search(rf"^{field}:\s*\S", m.group(1), re.M):
                problems.append(f"frontmatter is missing a non-empty {field}")
    documented = set()
    if "## Files not bundled with this skill" in text:
        tail = text.split("## Files not bundled with this skill", 1)[1]
        documented = set(re.findall(r"`((?:references|scripts|assets)/[\w./-]+)`", tail))
    for ref in sorted(set(re.findall(r"`((?:references|scripts|assets)/[\w./-]+)`", text)) - documented):
        if not os.path.exists(os.path.join(root, ref)):
            problems.append(f"referenced file is missing: {ref}")
    if problems:
        print("Skill contract check FAILED for", root)
        for p in problems:
            print(" -", p)
        return 1
    print("Skill contract check passed for", root)
    return 0

if __name__ == "__main__":
    sys.exit(main())
