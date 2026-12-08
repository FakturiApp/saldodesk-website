---
title: How do I record a payment for an invoice?
topic: payments
screens: [payments.window.new, documents.view.invoice, documents.view.receipt_invoice, documents.view.cost_invoice]
refusals: [payment.credit_over_debt, payment.credit_before_note, payment.setoff_not_money, payment.credit_leaves_advance]
module: null
top: true
related: [vnesi-izvod, premesti-plakjanje, avans-od-kupuvach, knizno-zadolzhuvanje]
---
<!-- English translation of src/content/help/vnesi-plakjanje.md. Translate again when that file changes. -->

When the customer pays, you record the payment on their invoice. That way the invoice knows how much has been paid and how much is still open.

1. Open the invoice: in **Documents**, click it.
2. Below the invoice is the **Payments** section. Click **Record a payment**.
3. **Amount** already shows how much is still owed. If the customer has an open credit note (CN), the amount is already lowered by it (see below). If the customer paid a different amount, change it.
4. **Date** is today. If the money arrived on another day, change it.
5. If you like, choose the **Payment method** (by name, for example "Bank payment") and fill in the **Reference**.
6. Look at the **Closes** section: these are the documents the payment closes, and how much on each. If the customer has an open CN, it is first, ticked, with a minus.
7. Click **Save**.

## What happens
- Next to **Payments** it says **Paid**, **Partly paid** or **Unpaid**.
- Next to that you see **Invoiced**, **Paid** and **Remaining**.
- The payment also shows in the **Payments** list (in **Documents**, the **Payments** button at the top right).

## The Closes section
The app itself suggests which documents the money closes: first the document you opened the window from, then the partner's oldest open documents.

- You can change the amount on each row. An amount you entered yourself stays, even when you untick another row.
- If you untick a row, its money goes to the next open invoice. Under **Left as an advance** is only what does not close any document. The row stays in the list, so you can tick it again.
- If the customer paid more than they owe, the extra also stays as an advance. For what an advance is, see [What is an advance and where do I see it?](../avans-od-kupuvach/).
- If the invoice was already lowered by a credit note made from it, its row says why, for example "Billed 13.283,00 · CN 1/2026 −741,00". That credit note is not a separate row: the invoice already owes less.

If the money went to the wrong invoice, that is fixed on the payment itself. See [The payment closed the wrong invoice. How do I move it?](../premesti-plakjanje/).

> **Important**
> Before **Save**, check the **Closes** section. The money first closes the document you opened the window from, and whatever is left goes to the partner's oldest open documents.

## The customer deducted the CN from the payment
Sometimes the customer pays less, because they deducted the credit note (CN) you gave them separately: a bonus or a promotion, with no invoice behind it. For example: invoice 13.283,00, CN 741,00, and the customer paid 12.542,00. You record the payment once, and both documents are closed.

1. On the invoice, click **Record a payment**.
2. In **Closes**, the CN is first, ticked, with a minus: −741,00. Below it is the invoice, with 13.283,00.
3. **Amount** is already 12.542,00, the invoice minus the CN. Under the list you see the calculation: "Invoices 13.283,00 − CN 741,00 = 12.542,00". **Allocated** is 12.542,00: that is the money.
4. Click **Save**.

The invoice becomes **Paid**, and the CN **Closed**. In the invoice's **Payments** section, next to the payment, it says what it is made of: "(payment 12.542,00 + set off CN 1/2026 741,00)". The CN says in which payment it was set off.

A payment that sets off a CN does not leave an advance: the CN covers only what the money does not cover.
- The customer paid the whole invoice (13.283,00) and did not deduct the CN: untick the CN. **Amount** becomes 13.283,00 (if you did not change it by hand), and the CN stays open for later. If you leave it ticked, the CN is set off against the customer's next open invoice, if there is one; if there is none, it stays at 0 and is not set off.
- The customer paid 13.000,00: on this invoice the CN covers only 283,00, which is what the money does not cover. The rest of the CN goes to the next open invoice, if there is one; if there is none, it stays open, and the CN is **Partly used**.
- If you enter the amount on the invoice yourself (for example the full 13.283,00), the CN covers what the money does not cover.
- If the CN is bigger than what the invoices in **Closes** still owe, the rest of the CN stays open, and the CN is **Partly used**.
- A CN dated after the payment's **Date** is grey and not ticked: a payment cannot set off a credit note that was made later. Below it, it says the date of the CN and that it is set off with **Set off**. If you change **Date** to the day of the CN or later, the CN is ticked again by itself.
- The same goes when you pay a supplier: their received credit note with no invoice behind it is first in **Closes**, with a minus.

### Set-off without money
When the CN covers what the invoice still owes, or the money arrived before the CN, the invoice and the CN are closed without money, with a set-off.

- When the CN covers the debt, **Amount** is already 0. You can also type 0 yourself: then the CN is set off against the invoice, and the rest of the invoice waits for payment. The window's title becomes **Set-off**, and **Payment method**, **Account** and **Statement no.** are gone, because no money moves. Click **Save**.
- Or open the CN and click **Set off**: the window opens with the CN ticked and **Amount** 0. **Date** is today, or the day of the CN if that is later. In **Closes**, the CN closes the customer's oldest open invoices. If the customer has no open invoice, the window says there is nothing to set it off against, and **Save** is grey: the CN stays open for later.

A set-off is a payment of 0. In the **Payments** list, in the **Account** column, it says **Set-off**. It does not count as money.

### When it is not saved
- The CN's minus row is bigger than the invoices the payment closes. Lower the minus amount on the CN, or tick more invoices.
- The payment with the CN would leave an advance: the minus row is bigger than what the money does not cover. Lower the CN's minus row or **Amount**. The same goes when you raise the amount of a payment that already sets off a CN.
- The payment is dated before the CN. Change **Date** to the day of the CN or later. If the payment really is before the CN (the customer paid, and the CN was given after that), set off the CN separately, with **Set off** on the CN.
- A set-off carries no money: its amount is 0 and it has no account or statement. If the customer paid money, record a new payment. A payment with money does not become a set-off, and a set-off does not become a payment with money.

## Account and statement
If the company has a bank account entered, the account is already chosen: the main account, the only account, or for a document in a foreign currency, the account in that currency. If there are several accounts, you can choose another one in **Account**. Next to the chosen account is **Statement no.**

A payment through an account without a statement number gets the **Awaiting statement** mark. See [How do I enter a bank statement?](../vnesi-izvod/). If the customer paid in cash, choose "Cash payment" in **Payment method**: then the payment has no account and does not wait for a statement.

## Paying a supplier
What we pay a supplier is recorded the same way: on their invoice (**Receipt invoice**, **Cost invoice** or **Import cost invoice**), in the **Payments** section, with **Record a payment**.

Payments for a foreign-currency invoice are recorded in its **Payments** section, with the exchange rate at which it was paid. See [How do I enter import costs and finalize the foreign-currency invoice?](../devizna-troshoci/).

## When the button is not there
- The invoice is a draft. A payment can only be recorded on an issued invoice.
- Your account does not have the **Record & void payments** permission. Ask the administrator.
- If you do not even see the amounts in **Payments**, the account also lacks the **View payments & debt** permission.
