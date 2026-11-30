---
title: How do I enter a forwarder's invoice for an import?
topic: documents
screens: [documents.new.import_cost_invoice, documents.view.import_cost_invoice]
refusals: [document.cost_other_needs_name, document.cost_duties_vat_zero, document.import_cost_target_invalid, document.import_cost_target_no_goods, document.import_cost_row_target_invalid, document.import_cost_row_target_no_goods]
module: import_export
top: false
related: [devizna-troshoci, devizna-faktura, vlezna-faktura-trosok, vlezna-kniga, za-smetkovoditelot]
---
<!-- English translation of src/content/help/vlezna-faktura-uvoz.md. Translate again when that file changes. -->

An invoice from a forwarder, carrier or insurer for an import is entered as an **Import cost invoice**. Its money goes into the cost price of the imported goods. Each line names the import invoice it belongs to — right away, or later, if the import invoice has not been entered yet. So one invoice can be for one shipment or for several shipments.

You write the amount only once, on the invoice. The import invoice shows the line with the invoice number, and the cost price of the goods includes it.

For an ordinary cost — electricity, phone, rent — enter a [Cost invoice](../vlezna-faktura-trosok/). An invoice for transport of goods bought in the country is entered the same way: that purchase has no import invoice, so the invoice does not change the cost price of the goods.

## Enter the invoice
1. At the top, click **Documents**, then **Purchasing**.
2. Click **Import cost invoice**, then the blue "+" button. **New import cost invoice** opens.
3. Choose the **Supplier** and enter the **Supplier invoice number**.
4. **Invoice date** is empty: enter the date written on the invoice. **Receipt date** is today — the day the invoice reached you. **Due date** fills in by itself when the supplier has agreed payment terms.
5. On the line, in **Cost type**, choose what the cost is: **Transport**, **Customs processing**, **Insurance**, **Other** or **Duties paid on your behalf**. What each type does is written below.
6. Under the type, in the "Pick an import invoice…" field, type a number or a supplier and choose the import invoice the cost is for. Only issued import invoices are offered. The line can be linked only to an import invoice that has goods: the cost is spread over the goods, so an import invoice with only services is refused. If you do not know yet which one it is for, leave the field empty.
7. In **Description**, write what it is, if you like. For **Other**, the description is required: the cost stands on the import invoice under that name.
8. In **Amount excl. VAT**, enter the amount, and in **VAT** choose the rate: 18 %, 10 %, 5 % or 0 %. For **Duties paid on your behalf**, the rate becomes 0 % by itself: duties are re-invoiced without VAT, because VAT paid at customs is part of their amount. If you chose the rate on that line by hand, it stays — change it to 0 %. The app refuses any other rate.
9. Once you enter the amount, an empty row appears under the line. Enter the next line there. If one cost is for two shipments, enter it as two lines, each with its own import invoice.
10. Check the **Total incl. VAT** and click **Issue**. If you are not finished yet, click **Save draft**.

## What each type does
- **Transport**, **Customs processing** and **Insurance** are the same costs the import invoice has in **Costs**. They go into the cost price of the goods.
- **Other** is any other cost for the import, for example terminal, bank charges or storage at the border. On the import invoice it stands with the name from **Description** and also goes into the price.
- **Duties paid on your behalf** are the customs duty, the VAT paid at customs and the excise that the forwarder paid instead of you, and now re-invoices to you without VAT (0 %). They are in your debt to the forwarder — you pay them back. But they do not go into the price of the goods: the price already gets them from the customs declaration, through **Customs groups** on the import invoice. They are not in the purchase VAT book either, because VAT paid at customs is deducted through the import invoice.

## What goes into the price of the goods
- The linked line brings its **Amount excl. VAT** — for an invoice in a foreign currency, at its rate, in denars.
- The VAT from the invoice does not go into the price, because it is deducted in the purchase VAT book. It goes in only when it cannot be deducted: when **VAT not deductible** is ticked on the invoice, or when the company is not a VAT payer. The VAT on an invoice from a foreign supplier goes in too: such an invoice is not in the purchase VAT book, so nothing deducts its VAT there.
- Only an issued invoice counts. A draft or a voided invoice brings nothing.
- The cost is spread over the goods of the import invoice by value, the same as the costs in **Costs**.
- Every change recalculates the price: when the invoice is issued, changed or voided, and when a line is linked, unlinked or moved to another import invoice. This applies both before and after **Finalize**. The cost of the goods still in stock is corrected. For goods already sold, the difference is calculated on the sales themselves.

## A line without an import invoice
The invoice often arrives before the import invoice has been entered. Then leave the import invoice field empty and issue the invoice. The debt and the VAT are calculated normally. The invoice shows a yellow warning: how many lines, for what amount, are not linked to an import invoice and so do not go into the price of any goods.

When the import invoice is issued, link the line in one of two ways:
- on the invoice, click **Edit**, choose the import invoice on the line and click **Save**;
- or on the import invoice, click **Link an invoice** (below).

You find the invoices waiting for an import invoice quickly: in the **Import cost invoice** list, click **Unlinked**. Only the invoices that have at least one line without an import invoice remain.

## Linking from the import invoice
1. Open the import invoice. Under **Costs** there is the **Cost invoices** section.
2. Click **Link an invoice**. The lines without an import invoice from issued import cost invoices appear, from any supplier, newest first. You can search by invoice number or by supplier.
3. Tick the lines for this import invoice and click "Link the selected".

The line now stands in **Cost invoices**: the invoice number, the supplier, the type and the amount in denars. The amount here can only be read — it is changed on the invoice.

To remove it, click **Unlink** next to it and confirm. The line stays on the invoice, without an import invoice, and can be linked again.

What the yellow "… goes into the price of the goods twice" on the import invoice means — see [How do I enter import costs and finalize the import invoice?](../devizna-troshoci/).

## Payment
When you pay, click **Record a payment** on the invoice. The invoice is a debt to the supplier, the same as a **Cost invoice**. An invoice from a domestic supplier can also go into an offset.

## A foreign supplier
If the supplier is foreign, **Currency** appears on the screen. When the currency is not MKD, **Exchange rate** appears too — enter it. In the price of the goods, the line goes in in denars, at that rate. Such an invoice does not go into the purchase VAT book. You see it in **For the accountant**, as a possible internal invoice 240 — see [What does "For the accountant" show (forms 240, 220 and 500)?](../za-smetkovoditelot/).

## If you made a mistake
- The invoice has **Edit** and **Void**. With **Edit** you change the lines — the type, the import invoice, the amount — and the price of the goods is recalculated. On an issued invoice, the supplier, the currency and the exchange rate cannot be changed: void it and enter it again.
- **Void** does not work while the invoice has a payment: remove the payment first. With voiding, the debt to the supplier ends, and the lines leave the price of the goods.
- An import invoice that a line is linked to cannot be changed so that it is left with only services: the cost would have no goods to fall on. The change is refused. First unlink the lines — on the invoice with **Edit**, or on the import invoice with **Unlink** — or leave goods on the import invoice.
- An invoice from a filed VAT period cannot be changed or voided — see [Why can't I change a document from a filed VAT period?](../podnesen-ddv-period/). Linking and unlinking an import invoice from a filed period is allowed: the link changes the price of the goods, not the book.

## What the app does not do yet
If the supplier sends you a credit note or debit note for this invoice after its VAT period has been filed, it does not change the cost price of the goods. While the period is open, change the invoice itself with **Edit** — the price follows it.
