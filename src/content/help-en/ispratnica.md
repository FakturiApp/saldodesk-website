---
title: How do I make a dispatch note?
topic: documents
screens: [documents.new.delivery, documents.view.delivery]
module: null
top: false
related: [faktura-od-ispratnica, nema-zaliha, napravi-faktura, rabota-bez-vrska]
---
<!-- English translation of src/content/help/ispratnica.md. Translate again when that file changes. -->

You write a dispatch note when the goods leave for the customer before the invoice. The goods leave stock right away, and you make the invoice later, from the dispatch note.

1. At the top, click **Documents**, then **Sales**.
2. Click **Dispatch note**, then the blue “+” button at the end of the row of document types.
3. **New document** opens with **Dispatch note** selected. In **Customer**, pick the customer. **Date** is the delivery date, the day the goods leave. The same date also goes on the invoice made from the dispatch note.
4. If the company has more than one warehouse, pick in **Warehouse** which one the goods leave from.
5. In **Product**, pick the product. In **Qty**, enter the quantity. **Price** fills in by itself. The customer pays by the invoice, not by the dispatch note.
6. If the product has serial numbers, the app asks you to pick the pieces that are leaving.
7. Click **Issue**.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/900"><img src="/help-img/en/sell-ispratnica-izdadi.webp" alt="A filled-in dispatch note and the Issue button" width="1280" height="900" loading="lazy" decoding="async"><span class="shot-ring" style="left:90.41%;top:92.51%;width:4.98%;height:4.00%"></span><span class="shot-tag is-above is-left" style="bottom:7.49%;right:7.10%">Click here</span></span><figcaption>A filled-in dispatch note and the Issue button</figcaption></figure>

The dispatch note gets a number, and the goods leave stock. If “Not enough stock” opens after **Issue**, see [It says “Not enough stock”. What do I do?](../nema-zaliha/).

If you are not done yet, click **Save draft** instead of **Issue**.

## After that
- You make the invoice from the dispatch note. See [How do I make an invoice from a dispatch note?](../faktura-od-ispratnica/).
- As long as no invoice has been made from the dispatch note, you can change it with **Edit**.
- If the dispatch note is wrong, click **Cancel**, then confirm. The goods go back into stock. If the dispatch note was made from a quote that reserved stock, the app asks whether to bring the reservation back.
- For a warranty card for the goods, click **Warranty card**.

## Without a connection
On a computer that works without a connection to the server (see [How do I work on a computer when the server does not answer?](../rabota-bez-vrska/)), the dispatch note is filled in the same way, but **Issue offline** is there instead of **Issue**. The app asks once and says what follows:
- The dispatch note does not get a number now. The server gives it a number when it arrives, with the date of the day the goods left.
- The paper says “(provisional, no number)” and carries the mark of the computer, for example K1-0042.
- Once you issue it offline, the dispatch note can no longer be changed on that computer.

An invoice is not made from the dispatch note offline: **Make invoice** is not there. You make the invoice from it on the server, when the connection is back.

## A dispatch note that an invoice was made from
Once you make an invoice from the dispatch note, **Edit** is gone, because the invoice carries the dispatch note. **Cancel** is still there, as long as the invoice has not been sent to UJP (the Public Revenue Office):

1. On the dispatch note, click **Cancel**.
2. The app asks, and names the invoice and all the dispatch notes it was made from. If something was paid against the invoice, it becomes the customer's advance.
3. Click **Confirm**. If any of the dispatch notes was made from a quote that reserved stock, the app also asks whether to bring the reservation back.

The invoice and all its dispatch notes are cancelled together, and the goods go back into stock, only once. If the invoice is still a draft, the draft is deleted.

If you click **Cancel** on the invoice, and not on the dispatch note, the app asks whether to cancel only the invoice or the dispatch note too. With **Only the invoice**, the dispatch note stays issued, the goods stay with the customer, and you can make a new invoice from the dispatch note. See [How do I cancel an issued invoice?](../ponishti-faktura/).

> **Important**
> When the invoice has already been sent to UJP, or was printed for a private person without a tax number or for a foreign customer, the dispatch note cannot be cancelled. Then correct the invoice with a **Storno**. See [How do I cancel an issued invoice?](../ponishti-faktura/). Cancel also does not work when the invoice has a return note or a credit note on it, or when it is from a period for which VAT has already been filed.
