---
title: How do I work on a computer when the server does not answer?
topic: settings
screens: [settings.tab.sync]
refusals: [sync.numbers_pc_reports, sync.numbers_changed, sync.numbers_last_missing, sync.numbers_below_known, sync.numbers_on_pc, sync.numbers_one_pc, sync.numbers_pc_not_ready, sync.numbers_work_waiting, sync.numbers_taken, sync.numbers_unsent, sync.numbers_switch_off_first, sync.numbers_ending, document.pc_paper_number, sync.server_only, sync.offline_too_long, sync.device_not_on_this_pc, sync.not_enabled, sync.switched_off, sync.needs_https, sync.key_seen_on_http, sync.copy_too_old, sync.pc_code_invalid, sync.pc_code_taken, sync.pc_code_fixed, sync.offline_account_invalid, sync.clash_settled, sync.clash_not_found, sync.arrival_not_waiting, pc.foreign_origin, counter.offline_unsent, sync.unsent_work, document.offline_draft_kept, sync.clash_waits_for_earlier]
module: null
top: false
related: [napravi-faktura, ispratnica, partner-nov, servis-priem, oznachi-podnesena, nema-zaliha]
---
<!-- English translation of src/content/help/rabota-bez-vrska.md. Translate again when that file changes. -->

When SaldoDesk runs on a server, the computer at the counter (till, laptop) can keep a copy of the books. If the server stops answering (the internet is down, the server is switched off), work goes on at that computer: fiscal receipts are printed, invoices and dispatch notes are issued, new partners are entered and devices are taken in for service. When the link is back, the work is sent to the server by itself and gets its number there.

## Set-up (on the server)
This is done by an account with the **Settings** right. The users are chosen by an account with the **Manage accounts** right.

1. First the computer is connected to the server. At the top right click your name, then **Settings**, then **Synchronization**. Click **Connect a computer** and follow the steps. They are the same as for the printer, see How do I connect the printer to the computer at the counter? Work without a link goes only when SaldoDesk is opened at an https address (one that starts with https://): the copy carries the books and the passwords, so it must not go over a plain http link. A computer connected at an http address cannot be ticked: in its row it says “Over https only”. If the computer was ever connected over http, its key may have been seen on the network: it cannot be ticked even after it moves to https, until you connect it with **Connect again** (it gets a new key). Until then the server does not accept even the work that computer has already done offline: that work waits on the computer and is sent by itself once you connect it again over https. So connect it over https from the start.
2. In **Computers**, in the computer's row, write a short code in **Code**, for example K1. It does not change afterwards, and every piece of work done offline carries it in its reference, for example K1-0042.
3. Click **Choose users** and choose which users may work on that computer without a link. Only they sign in there offline. The copy keeps only the data that at least one of them may see. That is why the users are chosen before ticking.
4. Tick **Can work offline**.

The computer then builds its copy by itself. **Last caught up** says when it last received all the changes from the server, and **Unsent** says how much work done offline it has not yet sent.

## When the server does not answer
1. After about ten seconds without a link, the window “The server is not answering since …” opens on the computer.
2. Click “Work offline”. If you do not want to, click “Wait”. Later you can right-click the SaldoDesk icon next to the clock and choose “Work offline”.
3. SaldoDesk opens on the computer itself. Sign in with your user name and password.

At the top of the page there is a bar: “No link to the server”, how old the copy is and how much work is unsent. Click **My offline work** to see your work. Each item says what it is (**Fiscal receipt**, an invoice, a dispatch note, **New partner**, **Service ticket (intake)** or an operation of the till, for example **Daily report (Z)**) and whether it is **Not sent**, **Sent**, **Waits to be checked on the server** or **Set aside**.

## What works offline
- You can look at everything the users of that computer may see: products, partners, stock, documents. Documents can be printed too.
- You can issue a **Fiscal receipt**, on the printer connected to that computer, as usual, see How do I issue a fiscal receipt? Stock and reservations are checked against the last thing the copy knows.

The printed receipt has no document number yet and stands as “Waiting for the server”. It gets its number on the server. Until then the program keeps it under the computer's code, for example K1-0042. It is not written on the paper. You see it in **My offline work**, in **Clashes** on the server (if the receipt waits to be checked), on the document itself and in its **History**, and search finds it too.

- **Fiscal till**, on the printer connected to that computer: **Control report (X)**, **Daily report (Z)**, **Cash in / out**, **Open drawer** and finishing an open receipt (below). Every operation goes to the server when the link is back, in order with the receipts, and it is seen there in **Operations** and in **The month's daily reports**.
- You can issue an invoice and a dispatch note - below, in “Invoice and dispatch note offline”.
- You can enter a new partner, without an **Internal code**: the server gives the code when the partner arrives. See [How do I add a new partner?](../partner-nov/)
- With the **Service** module: you can take a device in for service, and for it a new client and a new machine. The ticket gets its number when it reaches the server. See [How do I take a device in for service?](../servis-priem/)

Everything else (quotes, pro-forma invoices, goods receipts, returns and book credit notes, an invoice from a dispatch note, advance, payments, VAT, the tax authority, the work on a service ticket, users, settings) is done on the server only. On the copy it is either not there, or it is refused with “This is done on the server only”. Rentals does not even open on the copy: the copy knows the machines at clients only so that it does not sell them as if they were on the shelf, without their data and contracts.

## Invoice and dispatch note offline
The invoice and the dispatch note are filled in as usual. See [How do I make and issue an invoice?](../napravi-faktura/) and [How do I make a dispatch note?](../ispratnica/). Instead of **Issue** it says **Issue offline**. Before issuing the document, the app asks once and says what follows:
- The document does not get a number now. The server gives it a number when it arrives.
- The invoice gets the date of the day it is really issued on the server, and the **Date of supply** stays the day the goods left. The dispatch note keeps the day the goods left.
- Once issued offline, the document can no longer be changed on the computer.

Stock on the computer goes down at once. The paper you print then says “(provisional, no number)” next to the document type and carries the computer's code: “Offline reference: K1-0042. The invoice with its number follows.” You print the real invoice with its number once the document has reached the server.

Offline, the invoice has no **Advance** part and is not made from a dispatch note, and a quote or a pro-forma invoice is not turned into an invoice. That is done on the server when the link is back.

The law gives 5 working days from the day the goods left to the invoice. An invoice made offline is issued only when it reaches the server. From the third working day the bar at the top says how many such invoices are still not issued: connect the computer. An invoice issued on the server later than 5 working days after the date of supply shows up in **Clashes**, so that you can check why it was late.

If the company works on one computer, it can give the invoice and dispatch note numbers itself, so the paper is the real one at once. See “This computer gives the numbers” below.

## Fiscal till offline
At the top click **Documents**, then **Fiscal till**, as usual. On the copy the card shows only the printer connected to that computer. A printer that is not on that computer is not used from here: its card says so.

- **Daily report (Z)** is done as usual: once a day, with a confirmation. The printer closes the day at once. The server records it when the work arrives, with its date.
- If a fiscal receipt issued on that computer was printed but not saved (for example, the computer switched off right after printing), the Z waits. Open that receipt and click **Print** (or **Print again**, if it says so): it is not printed again, only saved. Then do the Z.
- **Periodic report** and **Set the time** are not available offline. Do them on the printer's keypad (as in its manual) or on the server, when the link is back. If the printer's clock is off, the card says so.
- An open receipt on the printer:
  - from a fiscal receipt issued offline on that computer: **Finish it** or **Continue**, as usual;
  - a receipt that SaldoDesk does not recognize: **Finish it as it is**, as usual;
  - from a sale made on the server: it is not finished from here offline, and while it is open the printer prints nothing else. Finish it on the printer's keypad (take the rest of the payment) or wait for the link and finish it from **Fiscal till** on the server.
- A sale on the server whose printing was cut by the loss of the link does not stop the till on that computer. When the work from the computer reaches the server, open that sale on the server: the printer can no longer say whether it was printed, so the window asks you. If the receipt is printed, click **Finish without printing (the receipt printed)**, and **Print** only if it is not. This way nothing is printed twice.
- After the 5 working days have passed, **Daily report (Z)** still goes from **Fiscal till**, because the daily report is a legal duty and the printer reads the day from itself. **Control report (X)**, **Cash in / out**, **Open drawer** and **Finish it as it is** are then done on the printer's keypad or wait for the link.
- A fiscal receipt issued on that computer, for which it is not clear whether it was printed, is then sorted out from SaldoDesk as usual (**Finish it** or **Continue** if it is open on the printer, **Print again** if it was already finished on the keypad, **Finish without printing (the receipt printed)** if the window asks you), and then the Z. A new receipt is not printed: if the printer says the receipt was not printed, **Print** is refused and the sale waits for the link.
- An open receipt that can only be finished from here with **Finish it as it is**: finish it on the printer's keypad (take the rest of the payment), then do the Z. If the Z from **Fiscal till** still does not go, do it on the printer's keypad, because that always goes.
- If the Z is done on the printer's keypad, the server later reads only the last one. For the earlier days **The month's daily reports** will say that a Z is missing. So do the Z from **Fiscal till** as long as you can.

If the bar at the top says that an operation of the fiscal printer is not finished yet, and that does not go away in about ten minutes, open **Fiscal till**: the printer is read and the operation is recorded. An operation that was left without an answer holds the printer for 10 minutes at most.

## At most 5 working days
- The computer may work offline for at most 5 working days from the last catch-up. From the third day the bar says how many days are left.
- After that the copy is for reading only: you can look, but nothing is issued. The exceptions are the **Daily report (Z)** on **Fiscal till** and sorting out a receipt from that computer that may already be printed (above). Connect the computer to the server and wait for the copy to refresh.
- The same holds if the computer's clock has been set back. The bar then says “The computer's clock was set back”: set the right time and date in Windows, then connect the computer.

## When the company is read-only
If on the server the company is read-only (for example, the subscription is not paid), the bar on the computer says so and no new fiscal receipt is made there. Receipts that are already printed are sent to the server and booked as usual. On **Fiscal till**, **Daily report (Z)** and **Control report (X)** then go, as on the server, and **Cash in / out**, **Open drawer**, **Finish it as it is**, **Finish it** and **Continue** do not.

If an open receipt is left on the printer, there is only one way out: finish it on the printer's keypad (take the rest of the payment). Then open the sale and click **Print again**: the printer is read, the receipt is not printed again, only saved.

## Locking the screen
- On the copy there is no **Switch user**. A locked screen is not opened with a PIN or a password: click **Sign out**, then sign in again with your password.
- After the 5 working days have passed, the screen no longer locks by itself, so that it can be read. A screen that was already locked stays locked; after signing out, a new sign-in is possible only when the computer is connected to the server.

## When the link is back
1. The work is sent by itself, in order. The bar says how many of how many are sent.
2. When it says the link is back and everything is sent, click **Back to the server**. It does not have to be at once: nothing moves you while you are typing.

On the server every receipt, invoice and dispatch note gets its own number and is booked: stock, turnover, VAT. The new partner gets its code, and the service ticket its number (СВЦ-…).

## What waits and why
The server books the work in order, as it was done. Sometimes part of it waits:
- An invoice or dispatch note that the server cannot issue (for example, there is not enough stock on the server, or the user who made it no longer has the right) stays a draft with the computer's reference and waits in **Clashes**. Fix the cause (for example, enter the goods), then click **Issue** on the draft: it is issued, and the clash moves to **Settled** by itself. The draft is not deleted, because the goods are already with the customer. If the document is wrong, issue it, then cancel it.
- Work that names other work from the same computer (for example, an invoice for a partner entered offline, or a ticket for a new machine) waits until that one is booked. When it is booked, this one is booked by itself.
- A new partner with a tax number that already exists on the server is not entered twice: the existing one is used, and what the computer entered differently is written in **Clashes**.
- A machine whose serial number the server keeps at another client is not moved by itself: the ticket waits in **Clashes** until you move it on the server.

> **Important**
> Do not leave the computer switched off for long with unsent work. It is only on that computer until it is sent. “Disconnect” on the computer is refused as long as there is unsent work.

While the computer holds fiscal receipts printed offline, or printer operations (X, Z, cash in / out) that the server has not received yet, it does not print receipts from the server, because the fiscal printer at the counter may hold a receipt or a daily report that the server does not know about yet. **Print** on the server then says which computer is waiting: open SaldoDesk on that computer and wait for the receipts to reach the server. If the bar on that computer says the server does not accept some work (for example K1-0003), the work after it waits. Call the person who set up SaldoDesk.

## Clashes
Sometimes the work cannot be sorted out by itself when it arrives. For example: more was sold than there was in stock, or the server does not know a product or a printer that the work mentions. Then it goes into a list.

1. At the top, next to the “?”, a circle appears with the number of clashes waiting to be checked. Click it. Or go to **Settings** → **Synchronization** → **Clashes**.
2. In **Open** is every clash: when, from which computer, which document, who did the work and what clashed. **Open** opens the document, the partner or the ticket. The text says what to do. If several products were missing, each is written in its own line.
3. When you have checked it, click **Checked**. The clash goes to **Settled**, with your name and the time.

### Fiscal receipt
If more was sold than there was in stock, enter the goods that were missing, then click **Print** on the receipt. A second receipt is not printed, it is only booked.

A printer operation done offline can wait in **Clashes** too: if the printer was moved to another computer meanwhile, or if the server already has a daily report of that printer for that day. An operation of a user who is not among the users of that computer, or who no longer has the right for it, is recorded (the printer already did it), and the clash says so.

If the work took goods that were meanwhile reserved on the server for another customer (a quote, a pro-forma invoice), it is booked all the same, because the goods have already left. The reservation goes down by that much, and the clash says whom it was for. Tell the customer or order the goods.

If the fiscal receipt shows another total than the one the server works out from the lines (for example, the computer worked with an older version of SaldoDesk), the receipt is booked with the server's amount, and the clash gives both amounts. Check it and update SaldoDesk on that computer.

If a receipt arrives with the same till numbers as a receipt that is already booked (for example, the computer's data was put back by hand from a backup made while the receipt was printing), the server does not book it twice: the receipt waits, and the clash names the one already booked. If it is the same receipt, click **Checked**. The receipt is not booked again, and the computer deletes its copy of it at the next connection, so the stock it held is free again. If it is a different receipt with the same numbers (for example, the fiscal memory was replaced), click **Try again** and the receipt is booked. Only an administrator settles this clash, not the cashier who issued the receipt. If the total is not known for one of the two receipts, the receipt is booked, and the clash only says that a receipt with the same numbers exists. Check that it was not booked twice.

### Invoice and dispatch note
- A document the server did not issue waits as a draft - see “What waits and why” above. When you issue the draft, the clash moves to **Settled** by itself, with “Settled by issuing” and your name.
- If the invoice was issued on the server later than 5 working days after the date of supply, the clash only says that. Check why it was late, then click **Checked**.
- If the computer's clock was wrong, the document is kept with the day according to the server, and the clash gives both days. Fix the clock.
- The clashes about numbers (when the computer gives the numbers) are explained below, in “This computer gives the numbers”.

### Partner, client, machine and service ticket
- A partner with a tax number that already exists: the existing one is used, and the clash says what the computer entered differently. Check the card and complete it.
- A user who no longer has the right to enter everything for the partner: the partner is entered with only a name, a role and a phone, and the clash says what was not entered. Complete the card.
- A ticket taken in offline, for which the user may now not enter everything (for example a paid fee or an extra field): the ticket is entered, and the clash says without what. Complete the ticket.
- A machine at another client: move it on the server (the machine → **Edit** → client), then click **Try again**.
- Work that the server did not enter: the clash says why. Fix the cause on the server, then click **Try again**.
- Work of a user who no longer has the right for it, or who is not among the users of that computer: it is entered - other work may depend on it - and the clash says so. Check it.

### Work that waits for other work
When work waits for other work from the same computer, the clash says which. It is booked by itself as soon as the one it waits for is booked, and the clash goes to **Settled** with “Settled by itself”. So there is no **Checked** here. If the other one was fixed and this one still waits, the administrator clicks **Try again**.

### Try again
Work that waits and is not booked yet (for example, the server did not know the printer, the product or the client, or the booking failed), the administrator can send to be booked again once the cause is fixed. Click **Try again** in the clash's row and confirm. If the cause is fixed, the work is booked: the receipt or document gets a number and the goods are taken off the stock, and the partner or ticket is entered. If it is not, a new clash appears that says why it still waits. The old clash goes to **Settled** with “Tried again”. If it says that someone else was changing the same data at that moment, the clash stays open. Click **Try again** once more.

A clash settles itself in only two ways: when you issue the draft that was waiting, and when the work that another piece of work was waiting for is booked. Everything else is checked by a person, and nothing is deleted from the list. The administrator sees all the clashes. Everyone else sees the clashes of their own offline work and settles them if they have the right that work asks for.

> **Important**
> A receipt issued offline is already printed, so it is always booked, even when it arrives later, with a date in a VAT period that is already filed. That is why **Mark as filed** names the computers that have not caught up with the server since the period ended or still hold unsent work. If you can, first connect them and wait for the work to be sent, then file.

## New version
When there is a newer version of SaldoDesk on the server, a right click on the icon next to the clock shows an item that starts with “A new version is available”. Click it: the program downloads the new version from the server, makes a backup (with the unsent work), installs itself and starts again. It does not start while a receipt is printing or work is being sent. Then it says so and does nothing.

If the computer is connected to the server without an encrypted link (an address that starts with http://, not https://), the icon says “A new version is available” and asks you to install it by hand, and the program does not download it by itself: someone on the network could slip in another program. Then on that computer click **Download SaldoDesk for Windows** (or take the installer from the person who set up the server) and run it when no receipt is printing. The data, the link and the unsent work stay.

If the bar says the program is older than the server, the copy is not refreshed until you update it. The unsent work stays saved. After some updates the copy builds itself again once, at the first connection to the server, and the unsent work goes with it.

## Switching off offline work
When you untick **Can work offline**, no new fiscal receipt is made offline on that computer any more: the attempt is refused and it says to sell in SaldoDesk on the server. Work that the server has not received yet (and a receipt that may be printed but not sent yet) is still sent by itself, except from a computer whose key went over http: its work waits until you connect it with **Connect again** over https. The bar at the top says so. When the server has received all of it, the computer becomes only a counter again by itself, and the copy is kept aside in the backups folder.

If the computer has reported unsent work, the app asks first before it unticks. That work also shows up at **Mark as filed** until it reaches the server.

## This computer gives the numbers
For a company that works on one computer: that computer can give the invoices and dispatch notes their numbers itself - with the link and without it. The customer then gets a real invoice with a number, at once.

1. The computer must be able to work offline, be connected to the server and have sent all its work. No other computer of the company may work offline.
2. In **Settings** → **Synchronization** → **Computers**, in the **Numbers** column, tick **This computer gives the numbers**. It says “Switching on”.
3. At its next connection (about ten seconds) the computer takes over the numbers - it continues where the server stopped. It says “On”, and it is recorded in **Events**.

While it is on:
- Invoices and dispatch notes are issued only on that computer. On the server and on every other computer there is no **Issue** for them - only **Save draft** - and it says which computer gives the numbers. This holds for automatic invoices too (rentals, recurring, service).
- A cancelled invoice or dispatch note keeps its number as a record, and it is not deleted or issued again on the server.
- A document issued offline reaches the server with its number and the date from the paper. If it cannot be issued on the server (for example there is no stock), it waits as a draft with that number in **Clashes** - when you fix the cause, click **Issue** on the draft: it is issued with the same number.

To switch it off: untick **This computer gives the numbers**. If the computer still has unsent work, this is refused - connect it and wait for it to send. Then it says “Switching off”, and the numbers return to the server when the computer connects and says which number it reached. Until then nobody issues an invoice or a dispatch note.

The server checks every number that arrives from the computer. A document is issued with its number only if it came from the computer that gives the numbers, was made after that computer took them over, the number is not further than that computer could have reached, and it is dated between the day it took over the numbers and the day the document reached the server. Otherwise the document waits in **Clashes**:
- a number the server does not accept (from another computer, from before the takeover or too far ahead) - a draft without a number, and the server's counter does not move;
- a date outside that time, or a number written differently than the company writes its numbers - a draft with its number: check the paper and the computer's clock, then click **Issue** on the draft.

Only an administrator settles these clashes.

### If that computer breaks, is lost or is switched off
While it is on, only that computer knows the numbers. If it was switched off with **Switch off**, connected again with **Connect again**, or did not report for more than an hour, **Give the numbers back** appears in its row in the **Numbers** column:

1. Click **Give the numbers back**.
2. For every document type and year, enter the last number that computer printed - read it from the last paper. The field is filled with the last number the server knows; a lower number is not accepted.
3. Click **Give the numbers back**. The server continues from the next number, and **Events** records who gave them back and which numbers they entered.

If the computer was only connected again with a new key and reports with the same copy, it goes on giving the numbers and the button disappears. If the computer does come back and sends a document with a number that the server meanwhile gave away, that document waits in **Clashes** without a number - the same number is never given to two documents. While the computer still reports, untick the setting instead of doing this.

> **Putting the server back from a backup**
> If the server is put back from a copy made before you switched this on, the server gives numbers again, and the computer stops at its next connection. A document that arrives with a number that another document has taken on the server meanwhile does not get a second same number: it waits in **Clashes** without a number, so that you can check it.

## Connect again and Switch off
- **Connect again** gives the same computer a new key, for example when the bar says the server does not accept the key. In **Settings** → **Synchronization**, in the computer's row, click **Connect again**, then **Copy**. On the computer: right-click the icon, “Link to the server”, “Connect again”, paste the text and click “Connect”. The copy and the unsent work stay, and the unsent work reaches the server after the computer takes the new code. Offline work is switched off until someone ticks **Can work offline** again.
- **Switch off** cuts the computer's key at once. The app first says whether the computer has reported unsent work or has not caught up for a long time.

> **If a laptop is lost or stolen**
> Click **Switch off** for that computer at once: the key stops working and the computer no longer sends or receives anything. The copy on its disk stays readable all the same, and in it is the data its users may see. So set a Windows sign-in with a password on every such computer and switch on disk encryption (BitLocker).

## Events
In **Settings** → **Synchronization** → **Events** is the history of the connected computers, newest first: when a computer was connected, connected again with a new key or switched off; when it was given a code; when **Can work offline** was ticked or unticked; when the users offline were changed (how many were added and how many removed); and when the server gave new books by itself. Every row says when, who and on which computer. A row that the server itself wrote, with no person, says SaldoDesk in place of a name. The list only shows - nothing in it is changed or deleted. It is seen by an account with the **Settings** right.

## Start over and putting back from a backup
- If the server's books are started over (“Start over”), the copy on the computer builds itself again. Unsent work done before that does not go into the new books, but it is not lost: it is put aside, and the bar says how many items there are and in which folder their file is.
- If the server is put back from a backup, the computer sends again by itself the work that the server no longer has, so the copy is built again. Work that the computer no longer keeps (it was sent more than 30 days ago) the server skips and puts in **Clashes**, with the references that are missing. Enter it again by hand, from the printed receipts. If the server does not accept some work, in **Computers**, in the **Unsent** column, it says at which reference it stopped.
- If the server's books are put back by hand from an older copy, without the step that goes after putting back, the server notices that by itself when a computer has read more than the books hold. Then it gives new books by itself, every connected computer builds its copy again, and **Events** records “The server gave new books by itself”.
- The copy on the counter computer is never put back from a backup. The program builds it again from the server by itself, with the unsent work. If the copy is nevertheless put back by hand from an older backup, a receipt printed after that is not lost: the server books it under the next free reference, and the clash says which reference it had first. Then check whether a receipt printed before the putting back is missing from the books.
