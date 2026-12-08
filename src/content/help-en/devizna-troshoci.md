---
title: How do I enter import costs and finalize the import invoice?
topic: documents
screens: [documents.view.import_invoice, documents.view.import_receipt]
refusals: [document.import_has_cost_bills, document.import_cost_line_taken, document.import_cost_line_not_linked]
module: import_export
top: false
related: [devizna-faktura, vlezna-faktura-uvoz, nabavna-nepoznata, vlezna-kniga, ddv-04]
---
<!-- English translation of src/content/help/devizna-troshoci.md. Translate again when that file changes. -->

Once the import invoice is issued, there is a green section with the payments and costs under the lines. From it, the app calculates the final cost price of the goods: at the rate you paid, together with the import costs.

Open the import invoice: in **Documents** → **Purchasing**, click **Import invoice**, then click on it.

## 1. Payments
Every payment to the supplier has its own rate. From them the app calculates the **Middle rate**.

1. In **Payments**, enter the **Date**, **Statement no.**, the **Amount** in the invoice's currency and the **Rate** it was paid at.
2. Click **Add payment**.

If the payment has already been entered, for example from the bank statement, click **Link an earlier payment** and pick it.

## 2. Costs
3. In **Costs**, enter the amounts without VAT, in denars: **Transport**, **Customs processing**, **Insurance**. For another cost, click **+ cost** and write a name and amount. If the forwarder's invoice is entered as an **Import cost invoice**, do not also type its amounts here. See **Cost invoices** below.
4. In **Customs groups**, for each group from the customs declaration enter **Customs**, the **VAT (amount)** paid at customs, the **Rate %** (the VAT rate from the declaration) and **Excise**. Under VAT the app offers a suggestion; clicking it fills it in. The number from the declaration is what counts. Without the **Rate %**, the VAT base does not go into the VAT-04.
5. Click **Save costs**. If you leave the document before that (back, another tab, another document), the app asks first, so that what you entered is not lost.

The "in cost" tick next to each cost decides whether it goes into the cost price. A ticked cost is spread over the goods by their value. An unticked one is only recorded. **VAT: local costs (refundable)** usually stays unticked, because that VAT is refunded.

Above **Customs**, **VAT (amount)** and **Excise** there is also an **in cost** tick each. The one above **VAT (amount)** is ticked to start. While it is ticked, VAT paid at customs goes into the cost price and is not deducted in the purchase book. See [Where is the purchase VAT book and what is in it?](../vlezna-kniga/).

### Cost invoices
Under **Costs** is the **Cost invoices** section. It holds the lines from issued import cost invoices (from a forwarder, carrier or insurer) that are linked to this import invoice. See [How do I enter a forwarder's invoice for an import?](../vlezna-faktura-uvoz/). For each line you see the invoice number, the supplier, the kind and the amount in denars. They always go into the cost price and are spread over the goods like the costs you entered, and they have no **in cost** choice. The exception is the **Duties paid on your behalf** lines: they never go into the price, because the price gets customs, VAT and excise from **Customs groups** (below). The amounts here are read-only: you change them on the invoice itself. On the printed import invoice too, they are among the costs, under **Cost invoices**, each with the amount that goes into the price. Duties paid on your behalf are not there, because they do not go into the price.

- **Link an invoice** offers the lines without an import invoice from the issued import cost invoices. Tick them and click "Link the selected".
- **Unlink** removes the line from this import invoice. The line stays on the invoice and can be linked again.
- If someone linked or unlinked the same line in the meantime, the app says so and changes nothing. The list refreshes. Pick again.

At the bottom of the section there are also the lines from import cost invoices that are still drafts and name this import invoice. Each has the mark "draft" and the supplier's invoice number, because a draft does not have our number yet. The amount is as on the invoice, in its currency. They do not go into the price of the goods until the invoice is issued. They have no **Unlink**: you change a line from a draft on the invoice itself.

Amounts typed by hand in **Costs** stay, as an estimate before the invoice arrives or for a cost that has no invoice.

An import invoice that has linked lines cannot be cancelled. The message names the invoices: an issued one by our number, a draft by the supplier's number. They are the same ones that are in **Cost invoices**. First unlink them with **Unlink**, then click **Cancel**. You unlink a line from an invoice that is still a draft on the invoice itself: click **Edit**, delete the import invoice on the line and click **Save draft**.

### The same cost twice in the price
When the same cost is both typed by hand in **Costs** (for example in **Transport**, ticked **in cost**) and linked from an invoice, it goes into the price twice. Then the **Cost invoices** section shows a yellow warning, for example "Transport goes into the price of the goods twice". It says:
- how much is typed by hand and how much each linked invoice brings;
- how much now goes into the price for that cost;
- what to do.

If the invoice is for the same cost, click "Remove the … typed by hand" in the warning. The app empties the field typed by hand and saves the costs. If they are two different costs, keep both. Then the warning stays, so that the double amount in the price can be seen.

The warning is for **Transport**, **Customs processing** and **Insurance**. A cost entered with **+ cost** and an **Other** line from an invoice are compared only when they have the same name.

### Duties the forwarder paid
The **Duties paid on your behalf** lines are in **Cost invoices** under their own heading. They are only for the record: they do not go into the price, because customs, VAT and excise reach the price through **Customs groups**. The app compares them with the total from **Customs groups**: **Customs**, **VAT (amount)** and **Excise**. When they are not the same, there is a yellow warning with both amounts and the difference. Then check the amounts from the customs declaration in **Customs groups**.

## 3. Finalize
6. Click **Finalize**. You can do it without a payment too: then the rate from **Issue** applies, and when you pay, the prices are recalculated by themselves.
7. If there is not a single cost, neither entered nor from a linked invoice, the app asks whether to finalize anyway. Linked **Duties paid on your behalf** and lines from an invoice that is still a draft do not count, because they do not go into the price. Confirm only if the import really has no costs.

## What happens
- The green section under the lines now says **Final**.
- The **Import receipt** already exists: the app makes it with **Issue**, marked "provisional". With **Finalize** it becomes final: the same document, with the same number. You find it under **Connected documents**.
- Every payment, every saved cost and every change to a linked cost invoice recalculates the import receipt, both before and after finalizing. The cost of the goods still in stock is corrected. For goods already sold, the difference is calculated on the sales themselves.
- You can keep changing payments, costs and lines (with **Edit**) afterwards.

Only an account with both permissions enters and changes payments and costs, and links and unlinks cost invoices: **Create & edit** (for documents) and **Costs & margins**. Without the first, the section is visible, but the fields cannot be changed and the buttons are not there. Without the second, the section is not there, because its figures are cost prices.

> **Important**
> Before **Finalize**, check that all the costs from the customs declaration and from the forwarding agent are there, entered in **Costs** or linked from an invoice. Without them, the cost price is lower than the real one, and the profit looks bigger.
