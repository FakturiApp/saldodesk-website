---
title: How do I print a receiving sheet (PLT) for goods coming into the shop?
topic: documents
screens: [documents.view.receipt, documents.view.receipt_invoice, documents.view.import_invoice, documents.view.transfer]
refusals: [tradebook.plt_type, tradebook.plt_not_posted]
module: null
top: false
related: [trgovska-kniga, pokrij-prodadeno, prenos-megju-magacini]
---
<!-- English translation of src/content/help/plt-priemen-list.md. Translate again when that file changes. -->

The receiving sheet (PLT) is printed for every lot of goods that comes into a shop: from a goods receipt, a receipt invoice, an import invoice or a transfer, and for the transfer that covers what was sold at the end of the day (the **PLT** button on a new transfer fills it in). The warehouse must be marked **Retail**. See [trgovska-kniga](../trgovska-kniga/).

1. Open the document.
2. On a goods receipt, a receipt invoice and an import invoice, at the top click **Print**, then **Print PLT**. On a transfer, click **Print PLT** at the bottom.
3. Click **Print**.

On the sheet, for each product: the quantity, the purchase price and value, the input VAT, the rate, the selling price with VAT that was in force on the date of the document, the selling value and the VAT in it.

The purchase price is the one the books know now. On a goods receipt that has an invoice entered, it is the price from the invoice. On an import invoice it is the price with the costs, in denars; until the invoice is finalised, the sheet says that the purchase price is provisional. The input VAT on an import invoice is the customs VAT, not a rate applied to the value. On a transfer, it is the price the goods left at. If the price of those goods arrives later, while the goods are in the shop or after they were sold from it, the sheet shows the new price.

A dash stands in place of the purchase price:
- if the price of the goods is not known yet;
- if the person does not have the **Costs & margins** right;
- on a transfer, a return note or a machine back from rental, if the goods moved on with a new transfer (or serial numbers were switched on for the product) before their later price arrived. The price is then recorded where the goods were, so the sheet cannot say how much of it is its own;
- on such a transfer also when goods of the same goods receipt were sold and returned before the price arrived.

The selling columns are always printed. The total covers only the known lines and is marked with an asterisk.

If a price later goes to other goods of the same product, not the goods this transfer brought, the purchase price stays known.

A receipt invoice made by entering an invoice on a goods receipt has a sheet of its own only if it brought goods itself: the lines it added, or, as a minus, the lines it did not invoice. If it only changed the price, it has no sheet of its own, because the purchase price is on the goods receipt's sheet. If it entered the same product as a new line instead of the goods receipt's line, at another price, the sheet has a line with quantity 0 and only the difference in the purchase price: the goods it did not invoice leave at the price they came in at, and its goods come in at the price from the invoice.

A transfer is printed after it has been received.
