---
title: The customer is returning the machine. What do I do?
topic: rentals
screens: [rentals.asset.basic, rentals.window.unbilled, rentals.tab.machines]
refusals: [rentals.end_mark_no_serial, return_no_serial, rentals.machine_has_serial, rentals.undo_sold, rentals.undo_written_off, rentals.undo_rented, rentals.undo_reserved, rentals.undo_moved, rentals.undo_value_taken, rentals.undo_arrived, rentals.undo_closing_invoiced, rentals.undo_no_record]
module: rentals
top: false
related: [iznajmuvanje-fakturiranje, iznajmuvanje-obnova-kraj, trebovanje-nivelacija-otpis]
---
<!-- English translation of src/content/help/iznajmuvanje-vrati-mashina.md. Translate again when that file changes. -->

With **Return machine**, the machine's rental ends: the machine goes back into stock, and the last part is billed.

1. First enter the last meter reading, from the day of the return. See [How do I enter the meter readings?](../iznajmuvanje-otchituvanja/). Without it, the copies since the last billing have nothing to be billed from.
2. In **Rentals**, click **Machines**, then click the machine. Or in the agreement, next to the machine, click **Return**.
3. At the bottom, in **Return machine**, enter in **Date** when the machine was returned. The date cannot be in the future, or before the day the machine was given to the current customer (for a moved machine, before the day of the move). If the machine has no serial number and its model keeps serial numbers, **Serial number** also appears here: enter the number from the machine. The machine goes back under that number and keeps it.
4. Click **Confirm return**. The app asks once more, with the machine and the date: confirm.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/1100"><img src="/help-img/rentals-vrati-mashina.webp" alt="The Return machine section and the Confirm return button" width="1280" height="1100" loading="lazy" decoding="async"><span class="shot-ring" style="left:83.53%;top:91.07%;width:11.86%;height:3.45%"></span><span class="shot-tag is-above is-left" style="bottom:8.93%;right:10.54%">Click here</span></span><figcaption>The Return machine section and the Confirm return button</figcaption></figure>

## Unbilled months
If some month before the return has not been billed, the **Unbilled months** window opens instead of the return. After the return, those months can no longer be billed.

- “Calculate the month …”: bills that month. The button appears when there is a reading that closes the month and if you have the **Billing & reports** right.
- A month that is “waiting” (the month before it, or the month of the move, has not been billed) is billed after you bill that earlier month. The window then shows the months again.
- **Return without billing**: the machine is returned, and those months stay unbilled.
- **Cancel**: nothing is returned.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/800"><img src="/help-img/rentals-nepresmetani-meseci.webp" alt="The Unbilled months window" width="1280" height="800" loading="lazy" decoding="async"></span><figcaption>The Unbilled months window</figcaption></figure>

## What happens on the return
- The machine goes back into stock, into the warehouse it was rented out from, at its current value (after depreciation), not as new.
- A machine from the old rental program (Rent) never left its warehouse: while it is at the customer's, it is still counted in its warehouse (for example M4 Rental), as “at customers”. Its return does not change the stock: the machine is available again in that warehouse, with no second unit and no value. If the model keeps serial numbers, the machine's number is written into that warehouse. A machine that is not counted in any warehouse just ends, with no change to the stock.
- A final billing is made: the copies from the last billing up to the return, and the rent for the month of the return, if that month has not been billed yet. If the last billing already ends with the reading from the day of the return (the machine was returned on the billing day), there is no new rent. Only the copies made after that reading are charged, and if there are none, there is no final billing. If you have the **Billing & reports** right and a **Rent service** is set, it becomes an invoice in the mode set in **Automatic billing mode** (if that is **Report**, it becomes a draft). Otherwise it stays in **Billing** and you invoice it with **Invoice**.
- A message appears at the bottom right: which warehouse the machine was returned to and what was billed.
- The machine's agreement ends. If the agreement has more machines, they carry on. With the last machine, the agreement ends too.

> **Important**
> **Return machine** always puts the machine back into stock (a machine from the old program goes back into its warehouse, with no stock movement). For a machine that goes to scrap, return it first, then write it off with **Disposal** in **Documents**. See [Write-off, adjustment or disposal: when to use which?](../trebovanje-nivelacija-otpis/).

## I returned the wrong machine or the wrong day
1. In **Rentals**, click **Machines**, then click the machine.
2. Click **Undo the return** and confirm.

The machine is on its contract again, as if it was never returned: it leaves the warehouse at the value it came in at, and the final billing is deleted together with its draft. If the contract ended with it, it is valid again. If only the day was wrong, now return it with the right one.

The return is not undone, and it says why, if in the meantime:
- the final billing is on an issued invoice. Cancel the invoice first. If it is on a draft together with other machines, delete the draft first;
- the machine was sold, written off, reserved, moved to another warehouse or rented out again. First undo what was done with it;
- another sale from the warehouse has already taken its purchase value, or the number was received into stock with a goods receipt. Then rent the machine out again.

Returns made before this option was added have no record to be undone from. That machine is rented out again too.

## A machine from the old program with an ended contract
A machine whose contract ended in the old rental program keeps the whole history: the contract, the readings and the invoices. It is not at a customer's and adds no stock. Its warehouse counts it, but until you answer it is not available: it is not sold, not transferred and the stocktake does not expect it. Next to the quantity it says “contract ended N”. On the machine's page it says the contract ended, and you need to mark what happened to it:

- **Returned**: the machine is available again in its warehouse. The stock does not change.
- **Passed to the client**: after the contract the machine became the customer's. One unit leaves its warehouse for good.

A machine that is not counted in any warehouse is just marked: with both **Returned** and **Passed to the client**, the stock does not change.

Before it is saved, the window asks for confirmation and names the warehouse. If you answered wrong, click **Undo the answer**: the stock goes back to what it was, and the question opens again.

If the model keeps serial numbers and the machine has no serial number of its own, **Serial number** appears above the buttons: enter the number from the machine, then answer. Without the number neither can be saved, because it is not known which unit is its. A machine that already has a serial number does not get another.

The stocktake of their warehouse does not expect the machines waiting for an answer, so it does not write them off. If **Returned** or **Passed to the client** is marked while a stocktake is open, after the row was already counted, the stocktake knows it: it adds the returned machine as if it arrived after the count, and the unit that passed leaves only once. If the machine is already physically in the warehouse, mark it **Returned** before you count it, otherwise the stocktake will find it as a surplus.
