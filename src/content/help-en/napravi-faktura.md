---
title: How do I make and issue an invoice?
topic: documents
screens: [documents.new.invoice, documents.list]
refusals: [document.offline_no_advance, document.offline_not_from_delivery]
module: null
top: true
related: [skeniraj-stavki, nacrt-ili-izdadena, nema-zaliha, pechati-faktura, faktura-od-ispratnica, povtoruvachki-fakturi, rabota-bez-vrska]
---
<!-- English translation of src/content/help/napravi-faktura.md. Translate again when that file changes. -->

You make an invoice in **Documents**. When you issue it, it gets a number, and the goods leave stock.

1. At the top, click **Documents**.
2. Click the blue “+” button at the end of the row of document types.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/720"><img src="/help-img/en/napravi-faktura-plus.webp" alt="The blue “+” button in Documents" width="1280" height="720" loading="lazy" decoding="async"><span class="shot-ring" style="left:59.27%;top:27.78%;width:2.50%;height:4.44%"></span><span class="shot-tag is-above is-left" style="bottom:72.22%;right:39.48%">Click here</span></span><figcaption>The blue “+” button in Documents</figcaption></figure>

3. **New document** opens. At the top, check that **Invoice / dispatch note** is selected.
4. In **Customer**, type part of the customer's name and pick them from the list.
5. The **Date** is today. If the customer has agreed payment terms, the **Due date** fills in by itself.
6. If the company has several warehouses, pick in **Warehouse** which one the goods leave from.
7. In the **Product** field, type a name, code or barcode and pick the product. The **Price** fills in by itself, and if the customer has an agreed discount, **Disc.** fills in too. With a barcode reader, scan into the **Product** field on the empty row. See [How do I enter the lines with a barcode reader?](../skeniraj-stavki/).
8. Enter the quantity in **Qty**. If needed, change the **Price** or enter a **Disc.**, as a percentage or as an amount (see below).
9. For another product, type in the empty row below it (or click **+ add line**).
10. Check the amount at **Total incl. VAT**.
11. Click **Issue**.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/960"><img src="/help-img/en/faktura-izdaj.webp" alt="A filled-in invoice and the Issue button" width="1280" height="960" loading="lazy" decoding="async"><span class="shot-ring" style="left:90.41%;top:89.02%;width:4.98%;height:3.75%"></span><span class="shot-tag is-above is-left" style="bottom:10.98%;right:7.10%">Click here</span></span><figcaption>A filled-in invoice and the Issue button</figcaption></figure>

The invoice opens, now with its own number. From here you can print it. See [How do I print an invoice?](../pechati-faktura/).

> **Important**
> **Issue** issues the invoice right away: it gets a number, and the goods leave stock. If you are not done yet, click **Save draft**. The difference is explained in [What is a draft, and what is an issued invoice?](../nacrt-ili-izdadena/).

If the “Not enough stock” window opens after **Issue**, see [It says “Not enough stock”. What do I do?](../nema-zaliha/).

If the goods have already left with a dispatch note (see [How do I make a dispatch note?](../ispratnica/)), make the invoice from it. See [How do I make an invoice from a dispatch note?](../faktura-od-ispratnica/).

## Discount as a percentage or as an amount
Next to the **Disc.** field there is a “%” sign: the discount is a percentage. Click “%” and the field becomes an amount: next to it, it says “den.”, and the number you enter is taken off the price of each unit. For example, a price of 1.000 and a discount of 100 den. means 900 per unit. Another click on “den.” turns it back into a percentage. A line does not have both a percentage and an amount entered by hand: when you switch, what was entered in the other unit is deleted.

It is the same in **Edit** on the document. On the printed invoice the column is **Discount**, and each row shows whether it is a percentage or an amount.

## Without a connection
On a computer that works without a connection to the server (see [How do I work on a computer when the server does not answer?](../rabota-bez-vrska/)), the invoice is filled in the same way, but **Issue offline** is there instead of **Issue**. Before issuing, the app asks once and says what follows:
- The invoice does not get a number now. The server gives it a number when it arrives. The invoice date is the day it is really issued on the server, and **Date of supply** stays the day the goods left.
- The paper says “(provisional, no number)” and carries the mark of the computer, for example K1-0042. You print the invoice with its number after it reaches the server.
- Once you issue it offline, the invoice can no longer be changed on that computer.

Without a connection, the invoice has no **Advance** section and is not made from a dispatch note. That is done on the server when the connection is back.

The law gives 5 working days from the day the goods left to the invoice. An invoice made without a connection is issued only when it reaches the server, so connect the computer in time. If “This computer gives the numbers” is set, the invoice gets its number at once and the paper is the real one.
