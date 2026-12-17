---
title: "I made a mistake on a service ticket. How do I correct it?"
topic: service
screens: [service.ticket.view, service.window.correct_client]
refusals: [service.client_document_issued, service.client_offer_issued, service.client_money_taken, service.client_payment_booked, service.pickup_not_recorded, service.ticket_closed]
module: service
top: false
related: [servis-nalog, servis-naplata, servis-otkazano]
---
<!-- English translation of src/content/help/servis-ispravi.md. Translate again when that file changes. -->

A wrong client, a wrong machine or a mistake in the text are corrected on the same ticket. You do not have to end it with **Cancelled** and write a new one.

## A wrong client
1. On the ticket, at the top next to the client and the machine, click **Change client or machine**.
2. In **Client**, choose the right client. If they are not there, type their name and choose to create a new one.
3. Say which machine is on the ticket:
   - **The same one, it is the new client’s**: the machine is moved to them, with all of its history.
   - **Another machine**: choose one of their machines or enter a new one. The old machine stays with the old client.
4. Click **Save**.

The draft documents, the reserved parts and the open complaints of the ticket move to the new client. The legal deadline, the lines and the prices do not change. **History** says from whom to whom it was changed, when, and who changed it.

## A wrong machine
1. Click **Change client or machine** and leave the client the same.
2. Choose the client's right machine, or enter a new one.
3. Click **Save**.

If **Accessories left** was filled in by itself from the old machine, it is filled in from the new one. What you wrote yourself stays.

## When it cannot be done
The client and the machine can be changed while nothing final has been done in the old client's name. The app says what is in the way:
- An issued invoice, fiscal receipt or write-off: cancel the document, click **Bill again** on the ticket, then change the client.
- An issued offer: click **Rejected…** on it. If it is accepted, first click **Take the answer back**. After the change, make a new offer.
- Money taken at intake: in **Money**, untick **paid** and save, change the client, then tick it again.
- The money is already recorded as a payment: void the payment in **Payments**.

> **Important**
> On a finished ticket, the client and the machine can no longer be changed.

## A mistake in the text of a finished ticket
Even when the ticket is **Closed**, **Cancelled**, **Unrepairable** or **Abandoned**, the texts can be corrected:
1. Next to **Work**, **Problem** or **Warranty**, click **Edit**.
2. Correct the text and click **Save**.

These can be corrected: **Reported problem**, **Accessories left**, **Diagnosis**, **Work done**, **Warranty (days)** and **Warranty until**. If you change only the days, the date is worked out again from the day the ticket was closed, unless you entered it by hand.

The name of the person who took the machine is corrected with **Edit** next to **Handed back to the customer**.

Every correction is recorded in **History**, with the old and the new. The lines, the prices and the money stay as they were charged.

## Who can do it
An account with the **Manage tickets & machines** right. On a computer that works without a connection, the client and the machine are not changed: do it when the connection is back.
