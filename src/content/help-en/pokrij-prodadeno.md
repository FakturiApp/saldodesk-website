---
title: How do I cover what the shop sold with a transfer at the end of the day (PLT)?
topic: documents
screens: [documents.new.transfer, settings.tab.warehouses]
refusals: [transfer.cover_exceeds, transfer.cover_day_future]
module: warehouse
top: false
related: [prenos-megju-magacini, nema-zaliha, magacini]
---
<!-- English translation of src/content/help/pokrij-prodadeno.md. Translate again when that file changes. -->

A shop often sells without stock, so its warehouse goes below zero. The goods are already in the shop, but in the books they are still in the central warehouse. At the end of the day, one transfer from the central warehouse covers all of the day's sales.

## Fill in the transfer
1. At the top, click **Documents**, then **Internal**.
2. Click **Transfer**, then the blue “+” button. **New transfer** opens.
3. In **From warehouse**, choose the central warehouse, and in **To warehouse**, the shop.
4. In **Date**, leave today. For a day you forgot, choose that day, even if it is in an earlier month.
5. Click **PLT**, the button that fills in the covering transfer. If you hold the mouse over it, it says what it does.

The lines are filled in with everything the shop sold that day: fiscal receipts, invoices and export invoices. Less what customers brought back to the shop with a return note that day, and less what another covering transfer already carries for that day. From what was sold, only what the covering transfers carry is taken off; an ordinary transfer is not taken off. Nothing is saved yet.

But never more than the shop is missing: how far it is below zero, less what is already on the way to it. An ordinary transfer is seen here too: if the shop had its own goods and sold from them, or already got the goods with an ordinary transfer (or they are on the way to it), it is not below zero for that and there is nothing to cover. When the shop starts the day at 0, this is exactly what was sold that day. That is why a sale that was cancelled, reduced or moved to another day after its day was covered is never covered twice.

6. Check the lines. You can lower a quantity and delete a line. If the product has serial numbers, choose which pieces go.
7. Click **Dispatch**.

The transfer carries the date of that day and a time from the settings, for example 07:00, as if it had been made in the morning. In **Documents** → **Internal**, the time stands next to the date, for example “30.11.2026 07:00”; sorted by **Date**, documents of the same day go by the time. The sales are in **Sales**, so the transfer and the sales of that day do not stand in the same list. It is received at once, without the **Receive** step. The goods that arrive first pay for the sales that were waiting for goods, starting with the oldest.

If you click **PLT** again later for the same day, only what was sold in the meantime is filled in. Two people sending at the same time cannot cover the same sale twice.

If the table already has lines, **PLT** first asks whether to replace them. Click **Replace them**. If everything is already covered, the shop is not below zero for what it sold, or the goods are already on the way to it, it says “Nothing to cover” instead of lines, and the old lines are deleted: this way an ordinary transfer that nobody checked never goes out. The goods are on the way when an ordinary transfer into the shop still waits for **Receive**: in **Stock** the shop is still below zero, but **PLT** does not carry the same goods once more. Open that transfer and click **Receive**. Then the minus closes too. If what was sold is more products than one document holds, the first ones are filled in; after **Dispatch**, click **PLT** again for the rest.

With **Stop covering**, the lines stay, but the transfer becomes an ordinary one: it carries the date from **Date** and is received like other transfers. It does not count as a covering, but the goods it carries lower the shop's minus at once when it leaves. So the next **PLT** does not carry the same goods once more.

## From Home
If the shop is below zero and has sold something that is not covered yet, on **Home**, in **Needs attention**, you see the shop's name, the oldest day whose sales the minus still needs, and how many products are waiting. The minus is counted on the newest sales first: a day when the shop sold from its own goods, or a day after which the goods were already received with an ordinary transfer, does not appear for a minus that today's sales made. A return note and a covered sale that was later cancelled or reduced are counted on their own day, as with **PLT**: if the shop sold more of the same product that day, Home may show an older day, and its transfer carries those sales too. Click there: **New transfer** opens for that day, already filled in. When that day is covered, the next one appears. Home looks back up to 31 days; an older day is covered by hand, with its date in **Date**.

The company's default warehouse (the one the transfer usually comes from) does not appear there, even when it is below zero.

## Dispatch note
A dispatch note is not covered by itself. It is covered on the day of the invoice that is made from it.

## The time of the transfer
The time is changed in **Settings** → **Warehouses**, in **Time of the covering transfer**. Enter it as HH:MM, for example 06:30, and click **Save**. Transfers already made keep their time.

## When it does not work
- “The transfer carries more than there is to cover” means that another covering transfer has already covered those products, they were not sold that day, the shop is no longer below zero for them, or the goods for them are already on the way to the shop (an ordinary transfer waiting for **Receive**). On a new transfer, click **PLT** again: it fills in the quantities that are left. On **Edit**, lower or remove those lines.
- “The day … has not come yet”: choose today or an earlier date.

> **Important**
> A covering transfer cannot be cancelled or changed while its goods pay for the sales that were waiting for goods, and that is as soon as it arrives. So before **Dispatch**, check **From warehouse** and the lines.

## A sale cancelled after it was covered
If you cancel a sale from the shop after its day was covered, its goods go back into the shop and stay there. If the shop does not sell them, return them to the central warehouse with an ordinary transfer: **From warehouse** the shop, **To warehouse** the central warehouse.
