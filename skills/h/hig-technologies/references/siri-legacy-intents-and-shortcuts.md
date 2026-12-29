# Siri — legacy SiriKit intents, donations, and shortcut parameters

Detail for [siri.md](siri.md): legacy SiriKit tables and mechanics.

## System-intent domains in the captured snapshot

| Domain | Intents |
|---|---|
| [VoIP Calling](https://developer.apple.com/documentation/SiriKit/voip-calling) | Initiate calls. |
| [Workouts](https://developer.apple.com/documentation/SiriKit/workouts) | Start, pause, resume, end, and cancel workouts. |
| [Lists and Notes](https://developer.apple.com/documentation/SiriKit/lists-and-notes) | Create notes; search for notes; create reminders based on a date, time, or location. |
| [Media](https://developer.apple.com/documentation/SiriKit/media) | Search for and play video, music, audiobooks, and podcasts; like or dislike items; add items to a library or playlist. |
| [Messaging](https://developer.apple.com/documentation/SiriKit/messaging) | Send, search for, and read received messages. |
| [Payments](https://developer.apple.com/documentation/SiriKit/payments) | Send and request payments. |
| [Car Commands](https://developer.apple.com/documentation/SiriKit/car-commands) | Activate hazard lights or honk the horn; lock and unlock the doors; check fuel or power level. |

## Custom-intent categories and verbs

Model a custom intent on the system-defined category closest to the action.

| Category | Default verb | Additional verbs |
|---|---|---|
| Generic | Do | Run, go |
| Information | View | Open |
| Order | Order | Book, buy |
| Start | Start | Navigate |
| Share | Share | Post, send |
| Create | Create | Add |
| Search | Search | Find, filter |
| Download | Download | Get |
| Other | Set | Request, toggle, check in |

Use an additional verb when it aligns Siri dialogue and button titles with how the app presents the action — for example, *buy* or *book* instead of the order category's default *order*.

## Donating actions and supporting suggestions

Donating information about actions helps the system offer them in search results, throughout the Shortcuts app, on the lock screen as a Siri Suggestion, in Now Playing (recently played media), and during Wind Down. Donations also power Automation Suggestions in the Shortcuts app's Gallery. See [Donating Shortcuts](https://developer.apple.com/documentation/SiriKit/donating-shortcuts).

- **Donate every time people perform the action**, so the system predicts the best time and place to offer it.
- **Only donate actions people actually perform.** A coffee app donates *Order coffee* when people order, not when they browse the menu; a media app donates a song's title and album only while it is playing. See [Improving Siri Media Interactions and App Selection](https://developer.apple.com/documentation/SiriKit/improving-siri-media-interactions-and-app-selection).
- **Remove donations whose underlying data no longer exists** — for example, delete donations for messaging a deleted contact — so the shortcut stops being suggested. Shortcuts people created themselves can only be deleted by them. See [Deleting Donated Shortcuts](https://developer.apple.com/documentation/SiriKit/deleting-donated-shortcuts).
- **Consider donating reservations** — ticketed events, travel itineraries, restaurant, flight, or movie reservations. They can appear as Calendar or Maps suggestions, on the lock screen with a check-in suggestion, or as a reminder using current traffic to recommend when to leave. See [Donating Reservations](https://developer.apple.com/documentation/SiriKit/donating-reservations).

### Suggested shortcuts for actions not yet performed

Provide a suggested shortcut for a useful action people have not performed — for example, *Order holiday coffee* for people who only order their daily coffee. Suggested shortcuts appear in the Shortcuts app's Gallery and shortcut editor. See [Offering Actions in the Shortcuts App](https://developer.apple.com/documentation/SiriKit/offering-actions-in-the-shortcuts-app).

### Shortcuts on the Siri watch face

On Apple Watch, people run shortcuts by asking Siri, tapping a shortcut [complication](https://developer.apple.com/design/human-interface-guidelines/complications), or using the Shortcuts app (watchOS 7 and later). To appear on the Siri watch face, define a *relevant* shortcut with information such as the time of day it is relevant and how it displays there, so the face can show it in the appropriate context. See [Defining Relevant Shortcuts for the Siri Watch Face](https://developer.apple.com/documentation/SiriKit/defining-relevant-shortcuts-for-the-siri-watch-face).

## Making shortcuts customizable: parameter summaries

Define a parameter for each detail the intent needs so people can edit values in the Shortcuts app. A *parameter summary* describes the action in a verb-first sentence using the parameters — for example, “Order *quantity* *coffee*.”

- **Provide a summary for each custom intent.** Include all required parameters and any that receive values from other apps or actions. Optional or rarely edited parameters may be omitted; they remain available under Show More.
- **Keep it short and clearly related to the intent title**, ideally beginning both with the same verb: title “Search encyclopedia,” summary “Search encyclopedia for *search term*.”
- **Make it read like a sentence**: sentence-style capitalization, no ending punctuation, and avoid punctuation generally — especially colons, semicolons, and parentheses.
- **Provide multiple variants when a parent parameter changes the others** — for example, one summary for picking a pickup store and another for a delivery address. Keep grammatical structure and parameter order consistent across variants.
- **Provide output parameters** people can use in multistep shortcuts — for example, an order's estimated delivery time and cost, to message a friend and log the transaction in a budgeting app.
- **Consider an input parameter** so the action automatically receives output from a preceding action — for example, an *image* parameter for a filter action. Configure it in the intent definition file; see [Adding User Interactivity with Siri Shortcuts and the Shortcuts App](https://developer.apple.com/documentation/SiriKit/adding-user-interactivity-with-siri-shortcuts-and-the-shortcuts-app#3239040).
- **Help people distinguish variations of one action** by designating the most identifiable parameter as the key parameter — for example, a contact photo for *send message* — and provide an image for it on every donation ([`INImage`](https://developer.apple.com/documentation/Intents/INImage)).
- **Avoid multiple actions for the same basic task.** Prefer one action that adds both text and an image to a note over separate actions; a few high-level actions combine more clearly in multistep shortcuts.

See [Shortcut-Related UI](https://developer.apple.com/documentation/SiriKit/shortcut-related-ui).
