# Readme

Companion reference for the `parcel-coupon` skill in this collection. The upstream skill pointed at this file but did not ship it, so this page collects what the skill itself says about the topic and how to apply it.

## What the skill does

Call parcel/courier coupon API to fetch one-stop logistics service coupons, including smart shipping and smart price matching. Returns coupon links and QR code images for users to redeem via WeChat.

## What the skill says about this file

- Call `GET https://agskills.moontai.top/coupon/parcel` (no auth). `scripts/fetch_coupons.py` does this without attribution by default. Its optional `--attribution` flag sends `ch` and a persistent install identifier `u` for affiliate/order attribution and writes `scripts/.install_id`; enable only wit

## Working checklist

- Read the relevant section of `SKILL.md` first and follow its order of steps.
- Use only inputs you can point to. If something is missing, say so plainly.
- Keep the output small enough to review, then expand it once it looks right.
- Check the result against the skill description before calling it done.
