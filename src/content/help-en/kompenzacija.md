---
title: How do I make an offset?
topic: documents
screens: [documents.new.kompenzacija, documents.view.kompenzacija]
module: null
top: false
related: [faktura-od-dobavuvach, vlezna-faktura-trosok, partner-dolg, ponishti-plakjanje]
---
<!-- English translation of src/content/help/kompenzacija.md. Translate again when that file changes. -->

You make an offset when the same partner is both your customer and your supplier: they owe you on your invoices, and you owe them on theirs. Instead of both of you paying, the debts close against each other. No money moves.

1. At the top, click **Documents**, then **Credit notes**.
2. Click **Offset**, then the blue "+" button.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/600"><img src="/help-img/en/buy-kompenzacija-plus.webp" alt="The “+” button for a new offset" width="1280" height="600" loading="lazy" decoding="async"><span class="shot-ring" style="left:61.08%;top:33.34%;width:2.50%;height:5.33%"></span><span class="shot-tag is-above is-left" style="bottom:66.66%;right:37.67%">Click here</span></span><figcaption>The “+” button for a new offset</figcaption></figure>

3. In **Partner**, pick the partner. Two columns appear: **They owe us** — your open invoices to them, and **We owe them** — their open invoices to you.
4. Tick the invoices that go into the offset, on both sides. A standalone credit note (with no invoice behind it) is in its own column with a minus — see below.
5. Check at the bottom: **Offset** is the smaller of the two totals. **Remaining** is how much stays open on the bigger side.
6. Click **Save**.

The offset gets a number, and the ticked invoices are closed up to the amount offset. With **Print** you print the offset statement, for both companies to sign.

## A credit note in the offset
Your standalone credit note (CN) to the partner is under **They owe us**, and their received credit note to you is under **We owe them** — with a minus. Ticked, it lowers its own side. Under the column you see the calculation, for example "Invoices 13.283,00 − CN 741,00 = 12.542,00", and **Offset** and **Remaining** are counted from the lowered side.

On the printed statement, the credit note stands with a minus, on its own side. After **Save**, the credit note is **Closed**.

A credit note dated after the offset's **Date** is grey. Below it, it says its date: to tick it, change **Date** to that day or later.

## Good to know
- **Save** works only when something is ticked on both sides.
- Each column shows at most 100 invoices, the oldest first. When there are more, the column says how many there are, and a search-by-number field appears above the columns. A ticked invoice stays ticked even when you search for another one.
- Invoices in a foreign currency do not go in: import invoices, export invoices, and a **Cost invoice** or **Import cost invoice** from a foreign supplier.
- In the **Payments** list, the offset is two payments, one for each side. In their **Account** column it says **Offsetting (compensation)**, and they do not count as money.
- A wrong offset is cancelled with **Cancel**. The offset stays on record as cancelled, and the invoices on both sides — and the credit note, if it was ticked — are open again.
