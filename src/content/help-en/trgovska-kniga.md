---
title: How do I keep the trade book (ET) for the shop?
topic: reports
screens: [reports.tradebook, settings.tab.warehouses]
refusals: [tradebook.not_retail, tradebook.period_invalid, tradebook.book_ended]
module: warehouse
top: false
related: [trgovska-kniga-zaklucuvanje, promena-na-ceni, plt-priemen-list, metg-materijalna-evidencija, pokrij-prodadeno, magacini]
---
<!-- English translation of src/content/help/trgovska-kniga.md. Translate again when that file changes. -->

Every shop must keep the trade book (ET, the record of retail trade) by law: the goods coming in and going out at selling prices with VAT, the price changes and the daily turnover. The app works out the book by itself from the documents, so you do not have to enter anything special.

## Mark the shop
1. At the top right, click your name, then **Settings**, then **Warehouses**.
2. On the shop's warehouse, click **Retail**.

This only switches the book on for that warehouse. Nothing else changes.

If you take the mark off after you have closed a month of the book, the book ends with the last closed month. The shop is still in the choice, with “without ‘Retail’, book up to …” next to its name. The closed months and the months before them open and print as before. The month after the last closed one does not open, the arrow for the next period goes nowhere, and a PLT is printed only for documents dated up to the end of that month. If you mark the shop **Retail** again, the book goes on. An archived shop keeps its book.

## Open the book
1. At the top, click **Reports**, then **Trade book**.
2. If you have several shops, choose one at the top left.
3. Choose **Month** or **Year**, and use the arrows to go to the previous or the next period.

**Book (ET)** opens. At the top are the **Opening balance**, the debit, the turnover and the **Closing balance**. In the table, in the order of the date and time of the document:
- **Purchase value**: the purchase value with VAT, as the books know it today. For a goods receipt that has an invoice entered, it is the price from the invoice (if the invoice entered the same product as a new line, at another price, the difference is on the invoice's row, with a selling value of 0.00). For an import invoice, it is the price with the costs, and until the invoice is finalised the figure has the sign † (provisional). For a transfer, it is the price the goods left at, and if its price arrives later, the new one. Only a person with the **Costs & margins** right sees it; for the others there is a dash. There is a dash also while the price of the goods is not known yet, and on a transfer or write-off of such goods. The dash stays too on a transfer, a return note or a machine back from rental whose goods moved on with a new transfer before its later price arrived, and on the row “Movement without a document” for a machine issued under rental that came back before its price arrived. See [plt-priemen-list](../plt-priemen-list/). Then the total covers only what is known, and has an asterisk.
- **Selling value**: the quantity at the selling price with VAT that was in force on the date and time of the document. A goods receipt, a transfer into the shop and a stocktake with a surplus are plus. A transfer out of the shop, a write-off, a disposal, a credit note to a supplier, a dispatch note without an invoice yet and a stocktake with a shortage are minus, in red.
- **Daily turnover**: one row for each day, with the fiscal receipts, the invoices and the export invoices of the shop, less the storno, the credit notes and the return notes. Only goods are counted; services are not in the book.
- **Balance**: how much the goods in the shop were worth at selling prices.

A cancelled document has no row in the book, even when a receipt invoice is cancelled together with its goods receipt (“Cancel both”).

Every change of the selling price or of the VAT of a product the shop held is a row of its own. See [promena-na-ceni](../promena-na-ceni/).

Every difference between the selling price and what was paid is a row of its own, with the number of the document that caused it, on the day of that document:
- **Discount on sales** or **Sold above the price**: a sale below or above the selling price.
- **Price difference**: a return note, where the goods come back at the selling price and the money at the price they were sold for.
- **Sale correction**: a storno or a credit note that gives back only the money; it stands on the day of the storno, not of the sale.
- **Sale without VAT**: an export invoice or a sale with 0 % VAT.
- **Not in turnover: a УЈП verdict with no correction of ours**: an invoice stornoed in UJP (the Public Revenue Office), with no storno from us. The money has left the turnover, and the goods stay sold.

A return note after a storno (goods only, no money) is an ordinary row with a plus. With fractions of a quantity, a **Rounding** of a denar or two may also appear. This way the balance is always the value of the goods in the shop.

The covering transfer (the **PLT** button on a new transfer) has the date of the day and an early time, so in the book it stands before that day's sales. See [pokrij-prodadeno](../pokrij-prodadeno/).

If a product has no selling price, it is valued at 0.00 and the book lists it at the top, in yellow.

## Printing
Click **Print**. The book is printed on the ET form, landscape on A4, with pages that the app divides by itself: on every page a total, and on the next one “Brought forward from the previous page”. At the end are the closing balance and places for a signature and a stamp. This is the form from the Rulebook (Official Gazette of RM no. 51/2004).

The table can also be taken out to Excel, with the button in the table.

> **Important**
> The book is worked out from the documents. If you later enter a document dated in a past month, the book of that month will change. So close the month you have printed and signed. See [trgovska-kniga-zaklucuvanje](../trgovska-kniga-zaklucuvanje/).

An accountant may want a few things done differently: the discount and the other differences at the sale (here they are rows in the selling value, each with its document), the shortage from a stocktake (here it is a minus in the selling value), the purchase value (here it is the one the books know today, so it can change after the invoice arrives) and the record of trade services (ETU), which the app does not keep. Ask them.
