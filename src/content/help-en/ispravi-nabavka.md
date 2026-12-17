---
title: I entered the wrong price, quantity or supplier on a purchase. How do I correct it?
topic: documents
screens: [documents.view.receipt, documents.view.receipt_invoice, documents.view.import_invoice, documents.view.opening]
refusals: [document.received_product_left, document.received_line_left, document.received_series_left, document.received_qty_left, document.received_cost_needed, document.fpr_matched_prices_only, document.opening_prices_only, document.supplier_other_currency]
module: null
top: false
related: [vnesi-priemnica, faktura-od-dobavuvach, devizna-faktura, pochetna-sostojba, seriski-broevi, serii-i-rokovi]
---
<!-- English translation of src/content/help/ispravi-nabavka.md. Translate again when that file changes. -->

Open the document, click **Edit**, correct it and click **Save**. This works even when part of the goods has already been sold. Every change is recorded in **History**: who made it, what it was and what it is now.

## What can be changed
- **Cost price**: always. The new price applies to the goods on the shelf and to the goods already sold, so the profit in the reports becomes correct.
- Quantity down: to the number of pieces that have already left. If you sold 4 of the 10 you entered, you can write 4 or more.
- Quantity up: if part has already been sold, the added pieces stand in a new line under the same product.
- **Supplier**: while the document has no payment and no credit note. On an invoice entered from a goods receipt, the supplier is changed on the goods receipt too.
- The invoice number, the dates and the note.

## When part of the goods has already left
The app names the line that cannot be changed:

- Another product in the row, or a deleted row: first correct the document the goods left with (for example the customer's invoice), then come back here.
- Less than has left: write at least as much as has left.
- Another batch: use **Correct batch** (✎ next to the batch). See [How do I track batches and expiry dates?](../serii-i-rokovi/).
- An empty cost price: enter the right price.

## An invoice entered from a goods receipt
If the invoice was entered with **Enter the invoice** on a goods receipt, **Edit** changes the prices and the data above. For another quantity or another product: **Cancel** → **Cancel only the invoice**, then issue the invoice again. See [How do I enter the invoice from the supplier?](../faktura-od-dobavuvach/).

## Opening balance
On the **Opening balance** document, only the cost price can be changed, and only after **Finish setup**. For a quantity, use a stocktake or an adjustment. See [How do I do a stocktake?](../popis/).

## Import invoice
The supplier can be changed only to another one that works in the same currency. If they work in another, cancel the invoice and enter it again.

## What cannot be changed
An invoice from a VAT period that has already been filed cannot be changed. Correct it with a document in the open period, for example a credit note. See [How do I return goods to a supplier or enter a credit note from them?](../vrati-stoka-dobavuvach/).
