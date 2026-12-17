---
title: How do I open and close a shift (X and Z)?
topic: shift
order: 1
related: [dneven-izveshtaj, den-i-izveshtai, naplata, ured-i-pechatach, lugje-i-pin, obuka, bez-internet]
keywords: [shift, open, close, x report, z report, x, z, daily report, cash, cash in, cash out, float, settlement]
---
<!-- English translation of src/content/help/express/smena.md. Translate again when that file changes. -->

In Express Plus the till works in shifts from the start. In Express you turn shifts on with one button: **Turn on shifts** in **Daily report**. To turn them off, close the shift, open **Shift**, close the window for a new shift and tap **Work without shifts**. Without shifts, the day is closed in [Daily report](../dneven-izveshtaj/).

A shift is the cash of one fiscal printer: how much was in the drawer at the start, how much was sold and how much should be there at the end. Each device sees the shift of the printer it prints on.

## Opening a shift
If there is no open shift on the device, quick sale and the **Shift** screen first ask for one to be opened.

1. Enter how much cash is in the drawer at the start, for change.
2. If you entered an amount, choose **Enter on the fiscal printer** (the printer records it as an official cash in) or **Already there** (if it is already entered on the printer).
3. Tap **Open shift**.

If the printer did not record the starting cash, the shift is still open and the till says why. The cash is already counted in the shift, so do not enter it again with **Put cash in**: it would be counted twice.

If the device has no fiscal printer chosen yet, the till says so and offers **This device**. See [How do I set up the device and the fiscal printer?](../ured-i-pechatach/)

## Current shift
In **Shift** you see **Current shift**: **Starting cash**, **Cash sales**, **Card sales**, **Cash in**, **Cash out** and **Should be in the drawer**. Under them is the number of receipts and voids, and **Settlement by person**: how many receipts, how much cash and card each employee has, and how many tables are still open.

Only the manager (and the owner) sees all the sums. The others see only the starting cash and their own row in the settlement. That way the cash is really counted, without knowing how much it should come to.

## Cash in and cash out
1. Tap **Put cash in** (you add money to the drawer) or **Take cash out** (you take money out).
2. Enter the amount and, if you want, a **Note**.
3. Tap **OK**.

The printer prints an official receipt. Anyone can put cash in. **Take cash out** is done by the manager; for the others, **Manager approval** opens, where the manager enters their PIN.

## X report
Tap **X report**. The printer prints the takings so far. Nothing is closed. The X report is done by the manager, or by another employee with a manager's PIN.

## Closing the shift
1. Count the cash in the drawer.
2. Tap **Close the shift**.
3. Enter how much you counted. The manager sees **Should be in the drawer**, **Counted** and **Difference** at once. The others only enter it, and the manager sees the difference.
4. Choose whether the printer prints the daily report (Z) now, at the end of the day, or no Z, if there will be one more shift today.
5. Tap **Close the shift**. If you are not a manager, **Manager approval** opens.

**The shift is closed** opens with all the figures. For the next shift tap **Open a new shift**.

> **Important**
> The daily report (Z) is printed only once a day, when the last shift is closed. If the Z is not printed, the till says why. The shift is then closed, and you print the Z when you close the last shift.

## On a computer that sells without the internet too
On a computer with SaldoDesk for Windows linked to the server, the shift works the same, with or without the internet: opening, cash in and cash out, the X report and closing with the daily report (Z). The printer prints at once, and each step goes to the server by itself, in order, together with the receipts.

There **Shift** shows the figures the computer knows: the starting cash, cash in and cash out, and the receipts issued on it. The server works out **Should be in the drawer** and **Difference**, with every receipt of the shift. The manager sees them in **Manage**, the **Day** tab, the **Shifts** part, once the computer has sent the shift. See [Does the till work without the internet?](../bez-internet/)

## Selling without a shift
The manager can set whether selling is allowed without an open shift: **Settings**, the **Selling** section, **Selling without a shift**: **Allowed** or **Only in a shift**.

When it is **Allowed**, the window for opening a shift can be closed with ×. The till then sells, and at the top it says “You are selling without a shift. These receipts count in no shift's cash.” From that message you can open the shift whenever you want.

When it is **Only in a shift**, the window does not close until the shift is opened.

## In training
In training there is no cash in, cash out, X report or closing: turn training off. Sales in training do not go into the shift.
