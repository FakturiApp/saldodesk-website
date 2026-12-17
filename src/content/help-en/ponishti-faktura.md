---
title: How do I cancel an issued invoice?
topic: documents
screens: [documents.view.invoice]
refusals: [document.locked, document.invoice_deliveries_ask, document.cancelled_not_deleted]
module: null
top: true
related: [storno-ili-ko, nacrt-ili-izdadena, podnesen-ddv-period, najdi-dokument, faktura-od-ispratnica]
---
<!-- English translation of src/content/help/ponishti-faktura.md. Translate again when that file changes. -->

An issued invoice that hasn't been sent to UJP (the Public Revenue Office) yet is cancelled with the **Cancel** button. The exception is an invoice dated up to a day for which VAT is already filed (see below).

1. Open the invoice: in **Documents**, click it.
2. Click **Cancel** (bottom left).

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/900"><img src="/help-img/ponishti-kopche.webp" alt="The Cancel button" width="1280" height="900" loading="lazy" decoding="async"><span class="shot-ring" style="left:3.83%;top:82.76%;width:7.46%;height:4.22%"></span><span class="shot-tag is-above is-right" style="bottom:17.24%;left:7.56%">Click here</span></span><figcaption>The Cancel button</figcaption></figure>

3. Read the message and click **Confirm**.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/720"><img src="/help-img/ponishti-potvrdi.webp" alt="Confirming the cancellation" width="1280" height="720" loading="lazy" decoding="async"><span class="shot-ring" style="left:58.36%;top:27.50%;width:7.11%;height:5.28%"></span><span class="shot-tag is-above is-left" style="bottom:72.50%;right:38.09%">Click here</span></span><figcaption>Confirming the cancellation</figcaption></figure>

## What happens
- The invoice gets the status **Cancelled**. It isn't deleted: it stays recorded, so you can always see what happened.
- The goods go back into stock.
- If the customer already paid, their payment is kept as an advance.
- If this is the last issued invoice, its number is freed and the next invoice gets it. Otherwise the number stays on the cancelled invoice.

The cancelled invoice is not in the normal list. You find it in **Documents**, with the **Cancelled** button.

If the number stayed, the cancelled invoice has an **Edit and issue again** button (except for an invoice made from a dispatch note, see below). With it you fix the invoice and issue it again, under the same number.

## An invoice made from a dispatch note
If the invoice was made from a dispatch note, after **Cancel** the app first asks what is cancelled. The window names the dispatch notes the invoice was made from.
- **Only the invoice**: only the invoice is cancelled. The dispatch note stays issued, and the goods stay with the customer. After that you can make a new invoice from the dispatch note. See [How do I make an invoice from a dispatch note?](../faktura-od-ispratnica/).
- **The invoice and the dispatch note**: the invoice and all the dispatch notes it was made from are cancelled. The goods go back into stock.

Pick one, then click **Confirm**. In both cases, the customer's payment against the invoice is kept as an advance.

If the invoice charged fewer pieces than the dispatch note, and some of those pieces have already been sold, **Only the invoice** does not work: the dispatch note cannot have all the pieces again. Then pick **The invoice and the dispatch note**.

A cancelled invoice made from a dispatch note has no **Edit and issue again**. Make a new invoice from the dispatch note.

## When the Cancel button is missing or doesn't work
- The invoice has been sent to UJP. Then it is corrected with a **Storno**, a credit note or a return note, depending on what the customer decided. See [Storno or credit note: when to use which?](../storno-ili-ko/).
- The invoice is to an individual without a tax number or to a foreign customer and has already been printed (or you clicked **Handed to the buyer**). It too is corrected with a **Storno**, a credit note or a return note. See [Storno or credit note: when to use which?](../storno-ili-ko/).
- The button is there, but after **Confirm** the app says “VAT is filed up to …”. That means the invoice is dated up to a day for which VAT is already filed, so it may not be cancelled or changed. Make a credit note (it gets today's date). See [Why can't I change a document from a filed VAT period?](../podnesen-ddv-period/).
- Your account doesn't have the **Delete & cancel** permission. Ask your administrator.

## Delete invoice
Sometimes the invoice also has **Delete invoice**. It is there only when the invoice:
- has no goods (services only);
- has no payment;
- has no linked documents;
- is the last issued invoice;
- hasn't been sent to UJP;
- isn't locked.

**Delete invoice** deletes the invoice completely, with no record, and the number is freed. If you want a record to stay, use **Cancel**.

A cancelled invoice, like every other cancelled document, is not deleted. It stays in the list as a record.
