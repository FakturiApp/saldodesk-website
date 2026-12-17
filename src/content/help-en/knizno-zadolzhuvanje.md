---
title: The customer has to pay extra. How do I make a debit note?
topic: documents
screens: [documents.new.knizen_izdaden, documents.view.knizen_izdaden]
refusals: [document.credit_used]
module: null
top: false
related: [storno-ili-ko, povratnica, e-faktura-ujp, vnesi-plakjanje]
---
<!-- English translation of src/content/help/knizno-zadolzhuvanje.md. Translate again when that file changes. -->

You make a debit note when the customer has to pay more than the invoice says: a price that was too low, forgotten transport, an extra cost. The goods do not move. Only the money changes.

## For one invoice
1. Open the invoice and click **New document from this one**.
2. Under **Correction of**, click **Credit/debit note (issued)**.
3. Next to **Type**, click **Debit**. Leave **Mode** at **Correct an invoice**.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/800"><img src="/help-img/en/sell-kz-tip.webp" alt="Type Debit on the new credit/debit note" width="1280" height="800" loading="lazy" decoding="async"><span class="shot-ring" style="left:9.71%;top:32.65%;width:5.21%;height:4.00%"></span><span class="shot-tag is-above is-right" style="bottom:67.35%;left:12.32%">Click here</span></span><figcaption>Type Debit on the new credit/debit note</figcaption></figure>

4. On the line you are fixing, enter either how many more pieces in **Correction (qty)**, or how much more money, without VAT, in **Amount (money)**. Not both on the same line. The price, discount and VAT are taken from the invoice.
5. Write a **Reason**.
6. Click **Issue**.

## Without an invoice
For a bonus, promotion or cost that is not tied to one invoice:

1. At the top, click **Documents**, then **Credit notes**.
2. Click **Credit/debit note (issued)**, then the blue “+” button.
3. Next to **Type**, click **Debit**, and next to **Mode**, click **Standalone (bonus/promo)**.
4. Pick the **Customer**.
5. For each line, enter a **Description**, the **Amount** without VAT and the **VAT**.
6. Write a **Reason** and click **Issue**.

A debit note made from an invoice is sent to UJP (the Public Revenue Office) just like the invoice. See [How do I send the invoice to UJP?](../e-faktura-ujp/).

A wrong date, reason or note is changed with **Edit**, as long as the debit note has not been sent to UJP. A wrong amount: cancel it with **Cancel** and enter a new one.

If the customer has to pay less, you do the same with **Type** **Credit**. See [Storno or credit note: when to use which?](../storno-ili-ko/).

## How a standalone credit note is closed
A standalone credit note (CN) is a bonus or a promotion with no invoice. It is not paid, and on its own it does not lower any invoice. It is closed by setting it off against an invoice of the customer:

- The customer deducted the CN from their payment: record the payment on the invoice with **Record a payment**. The CN is first in **Closes**, with a minus. See [How do I record a payment for an invoice?](../vnesi-plakjanje/).
- Without money (the CN covers the invoice, or the customer paid earlier): open the CN and click **Set off**. The **Set-off** window opens, with the CN ticked and **Amount** 0. In **Closes**, check which invoices it closes, then click **Save**.

In the CN's **Payments** section it says **Open**, **Partly used** or **Closed**, and how much is credited, set off and still open. Below that is each payment that set it off, with the invoices it closed. **Set off** is there while some of the CN is still open, for an account with the **Record & void payments** permission.

> **Important**
> A CN that has been set off (and also a received credit note from a supplier) is not cancelled and not changed (not the lines, not the date) while it is in a payment. If you click **Cancel**, nothing is cancelled: the message gives the dates of those payments. First take the CN off the payment: open the payment, click **Edit** and untick the CN (see [The payment closed the wrong invoice. How do I move it?](../premesti-plakjanje/)), or void the payment. If the CN was set off in an offset, cancel the offset. After that, the CN can be cancelled or changed.

## A rejected or stornoed invoice
A rejected invoice is fixed with a **Storno**, a return note for the goods and a new invoice. See [Storno or credit note: when to use which?](../storno-ili-ko/).

On a stornoed invoice, the storno has already returned the whole amount. For returned goods, make a return note. See [The customer is returning goods. How do I make a return note?](../povratnica/). If the storno is a mistake, cancel it first.

> **Important**
> You do not make a debit note on an invoice that the customer rejected at UJP, or that has been stornoed.
