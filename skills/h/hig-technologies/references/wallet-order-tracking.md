# Wallet — order and fulfilment details

Detail for `wallet.md` (Apple HIG Wallet snapshot; verify current SDK, entitlements, regional eligibility, and App Review rules before implementation). Open when implementing Wallet order tracking beyond the basics: order-management links, line items, app prioritisation, notifications, merchant contact, and shipping/pickup fulfilment.

An order gives people ways to contact the merchant and shows Apple Pay purchase details, fulfilment status, and per-item information.

- **Order-management link:** provide a universal link so people can open your order-management area even without your app installed. See [`Order`](https://developer.apple.com/documentation/WalletOrders/Order) and [Allowing apps and websites to link to your content](https://developer.apple.com/documentation/Xcode/allowing-apps-and-websites-to-link-to-your-content).
- **Line items:** describe each item clearly enough for people to verify the order — price, name, image via [`LineItem`](https://developer.apple.com/documentation/WalletOrders/LineItem). An order lists every item ordered; a fulfilment lists only the items it includes. A PDF receipt can be attached to an individual transaction when appropriate.
- **App list:** supply a prioritised list of your apps that might be installed. The system links to the highest-listed installed app; if none is installed, it links to the first app on the list.
- **Duplicate notifications:** tell the system to avoid Wallet order notifications when the customer already has an associated app installed, for example.
- **Merchant contact:** offer multiple methods so people can choose. Minimum is a link to the merchant's website or landing page; optionally add a Messages for Business link, phone number, email address, and support-page link. The Contact button presents a menu of the methods supplied. See [`Merchant`](https://developer.apple.com/documentation/WalletOrders/Merchant).

## Fulfilment

A multi-item order can have multiple fulfilments, each shipping or pickup (shoes shipped, T-shirt picked up). For each, supply enough for people to know where items are and when to expect them at their chosen destination, including an estimated arrival time. People particularly appreciate:

- a direct link to the carrier's page for a shipping fulfilment, in addition to the tracking number (show it on any intermediate tracking page you open too);
- a scannable barcode in Wallet when one is required for pickup, instead of hunting through email or a webpage;
- clear, detailed instructions for receiving or picking up the order.

Keep the fulfilment screen centred on order tracking: if you recommend your app or other services, prioritise tracking information over that content.

**Shipping values** should match what you actually know. Enter the carrier's name in `carrier` if known; otherwise leave the default "Track Shipment". If you can access interim carrier steps, use specific statuses (`onTheWay`, `outForDelivery`, `delivered`); if not, use `shipped`. Either way, provide a tracking link when available. See [`ShippingFulfillment`](https://developer.apple.com/documentation/WalletOrders/ShippingFulfillment).

**Status descriptions** should be approachable, accurate, and clearly related to the status; they are also a chance to use your brand's voice. For Issue or Canceled, be direct and thorough: why there's a problem and what the customer can do about it.
