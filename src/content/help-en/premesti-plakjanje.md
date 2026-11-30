---
title: The payment closed the wrong invoice — how do I move it?
topic: payments
screens: [payments.window.edit, payments.view]
refusals: [docs.advance_money_held, docs.allocation_over_returned, payment.credit_not_item]
module: null
top: false
related: [ponishti-plakjanje, vnesi-plakjanje, avans-od-kupuvach, iskoristi-avans, knizno-zadolzhuvanje]
---
<!-- English translation of src/content/help/premesti-plakjanje.md. Translate again when that file changes. -->

Which invoices a payment pays is changed on the payment itself. That is also how you link an advance to one specific invoice.

1. Open the payment: in **Documents** → **Payments**, click the row. Or on the invoice, in the **Payments** section, click **Edit** next to the payment.
2. The **Payment** screen opens. Under **What this paid** are the invoices it closes now.
3. Click **Edit**.
4. **Edit this payment** opens. Under **What this paid**, the invoices the payment already closes are ticked, and below them are the other open documents of that partner.
5. Untick the wrong invoice. Its amount is cleared from the field.
6. Tick the right one. The amount fills in by itself. **Can be closed** tells you the most that can go to it. If the partner has more than a hundred open documents, the list shows the oldest ones — find the right invoice with the search-by-number field above the list.
7. At the bottom, check **Allocated** and **Left as an advance**. Whatever isn't allocated stays an advance.
8. Click **Save**.

## The customer deducted the CN later
If the payment is already entered, and the customer deducted the credit note (CN) you gave them separately — a bonus or a promotion — you add the CN to that payment. For example: the payment of 12.542,00 closes 12.542,00 of an invoice of 13.283,00, and the remaining 741,00 is the CN the customer deducted.

1. Open the payment and click **Edit**.
2. Under **What this paid** you also see the customer's open CN, with a minus. Tick it. The minus amount fills in by itself (−741,00), and the amount on the invoice goes up by itself — from 12.542,00 to 13.283,00.
3. At the bottom, check: **Allocated** is 12.542,00, and **Left as an advance** is 0,00.
4. Click **Save**.

The invoice is **Paid**, and the CN **Closed**.

- The CN covers only what the payment's money does not cover. If the payment already pays the whole invoice, the CN has nothing to cover: ticked, it stays at 0 and is not set off.
- The CN is offered for the invoices the payment closes (the ticked ones). If the invoice is not ticked, tick it first, then the CN.
- A CN is added only to a payment dated on the day of the CN or later. A CN with a later date is grey — set it off separately, with **Set off** on the CN. See [How do I record a payment for an invoice?](../vnesi-plakjanje/).
- You take a CN off the payment the same way: untick it. If the amount on the invoice does not go back by itself (from 13.283,00 to 12.542,00), lower it — so that no more than **Amount** is allocated. The CN is open again, and the invoice owes that much again.
- A set-off (a payment of 0) is not emptied in **Edit this payment** — void it with **Void**: the invoice and the CN are open again.
- If you later cancel the invoice that the set-off closes, the CN opens by itself. The set-off stays in **Payments**, with 0,00, and closes nothing. You can remove it with **Void** on that payment.
- Only a standalone credit note is set off with a minus — a CN to a customer or a received credit note from a supplier, with no invoice behind it. A minus on an invoice, on a debit note or on a CN made from an invoice is not saved.

## When it can't be moved
- Money covered by an advance invoice: it is deducted only in the **Advance** section of a new invoice — see [How do I use an advance on a new invoice?](../iskoristi-avans/).
- Money from which an advance was returned: the returned part is under **Returned** and closes nothing. Only what is left after the return is closed with documents.
- Money that closes an invoice which has already deducted an advance from it: it can't be taken out or reduced while that invoice stands — first storno it or cancel it.

## What is recorded
The change shows in **Payment history**. The **Allocated** — **Closed** row says how much the payment closed before the change and how much it closes after it. Each credit note — the customer's CN or the supplier's received credit note — that you added, changed or removed has its own **Allocated** — **Credit note** row: added "CN 1/2026 741,00", changed "441,00 → 400,00", removed "741,00 → 0,00". The change is also recorded in the history of each invoice whose paid amount changed.

A payment in denars can't close an invoice in euros. If the payment was actually abroad, tick **Payment abroad** in the same window, choose the **Currency** and enter the **Exchange rate**. Then write the amount in the currency in **Amount**: the number isn't converted by itself, only the label next to the field changes — 61.500 denars left as they are would be saved as 61.500 EUR.

> **Important**
> The partner on a payment can't be changed. If the payment was entered on the wrong partner, void it and enter it again — see [How do I void or fix a wrong payment?](../ponishti-plakjanje/).
