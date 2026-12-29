# Wallet — identity verification strings and buttons

Detail for `wallet.md` (Apple HIG Wallet snapshot; verify current SDK, entitlements, regional eligibility, and App Review rules before implementation). Open when writing a Verify with Wallet purpose string or choosing a verification button label. A pass or verification flow does not itself authorize collecting identity data; example legal-purpose strings apply only where the stated legal requirement is actually established.

## Purpose strings

You must write a purpose string (usage description string) explaining why people need to share identity information; the system shows it in the verification sheet so people can make an informed decision. Aim for a brief, complete sentence that is direct, specific, and easy for everyone to understand: sentence case, avoid passive voice, end with a period.

Apple's examples:

- **Identity**, to support opening an account where proof of identity is legally required to prevent fraud: "Federal law requires this information to verify your identity and also to help [App Name] prevent fraud."
- **Driving privilege**, to support renting a vehicle that requires legal driving privileges: "Applicable state law requires [App Name] to verify your driving privileges."

## Button labels

Choose the system-provided label matching your use case ([`PKIdentityButton.Label`](https://developer.apple.com/documentation/PassKit/PKIdentityButton/Label)):

- **Verify Age with Apple Wallet** — verifying age completes the transaction (e.g. making a car available to lease).
- **Verify Identity with Apple Wallet** — verifying identity completes the transaction (e.g. a car rental).
- **Continue with Apple Wallet** — verification is one part of a process that also needs information Wallet doesn't provide, such as a Social Security number or phone number (e.g. opening a financial account, background check).
- **Verify with Apple Wallet** — the flow completes with no additional steps, but the age, identity, and continue labels don't fit (e.g. signing up for a government service).

All labels have a multiline variant the system uses automatically when horizontal space is constrained. The button is always white letters on a black background; choose the light-outline style ([`PKIdentityButton.Style.blackOutline`](https://developer.apple.com/documentation/PassKit/PKIdentityButton/Style/blackOutline)) when it must contrast with a dark app background, and adjust `cornerRadius` to match related buttons.
