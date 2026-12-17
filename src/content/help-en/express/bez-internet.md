---
title: Does the till work without the internet?
topic: devices
order: 2
related: [naplata, smetki, ured-i-pechatach, problemi]
keywords: [internet, connection, offline, no internet, server, computer, windows, sync, network]
---
<!-- English translation of src/content/help/express/bez-internet.md. Translate again when that file changes. -->

It depends on what the till runs on: in a browser on a tablet or computer, or on a computer with SaldoDesk for Windows linked to the server.

## Tablet or computer in a browser
When the connection drops, a bar appears at the top: **No internet. The receipt is kept on this device and sent by itself when the connection is back.**

1. The menu stays: the till keeps its own copy of the products and prices.
2. The receipt you are typing stays on the device.
3. If you tap **Print the receipt**, the till says that the receipt is waiting and will print by itself as soon as the internet is back. Do not tap again. The till tries by itself every few seconds, with the same receipt, so it never comes out twice.

The fiscal printer is reached through the server. That is why the receipt prints only when the connection is back.

## A computer that sells even without the internet
A computer with SaldoDesk for Windows, linked to the server, sells even when there is no internet. It keeps the products, prices and VAT, prints on its own fiscal printer, and sends the receipts by itself as soon as the connection is back. The server gives them their numbers.

The owner sets it up, in ⚙ **Settings**, the **Computers** section. It is easiest to open this on the till's computer itself:

1. Tap **Download SaldoDesk for Windows** and install it.
2. Tap **Connect a computer**. The till shows a **Connection text** and how long it is valid. Tap **Copy**.
3. In SaldoDesk for Windows on that computer, choose “Connect to SaldoDesk on a server” and paste the text. When the computer is connected, you see it in **Computers**.
4. In the computer's card, enter a **Code** (for example K1) and tap **Save**. Under “Can work offline” choose **Yes**, and with **Choose users** choose the cashiers who sell on it.
5. On that computer, open SaldoDesk Express from the desktop.

## What works without the server
Without the server you can sell on quick sale and print receipts. The whole shift works too: opening, cash in and cash out, the X report and closing with the daily report (Z). The printer prints at once, and the receipts and the shift's steps go to the server by themselves, in order, as soon as the connection is back. See [How do I open and close a shift (X and Z)?](../smena/)

While there is no connection, each employee signs in on the till with their password, not with a PIN: the PINs are kept only on the server. That is also why a manager cannot approve a discount or taking cash out with a PIN. They should switch to their own name on the till with their password and do it themselves.

The receipts of the tables wait for the server, because the tables are shared by all the waiters' devices. Phones and tablets work through the server, so without the internet they do not sell.

The computer sells without the server for at most 5 of the company's working days since it last connected to the server. From the third day, the bar at the top says how many working days are left.

A bar at the top of the screen says what is happening: that there is no connection to the server, how many receipts are not sent yet, and that they are being sent. With **Send now** you send them right away, and with **Receipts** you see them.

In **Receipts**, next to each receipt it says **Not sent**, **Sent**, **Held on the server** or **Set aside**. A receipt that is held or set aside needs to be checked by the manager.

> **Important**
> If the computer is without the server for too long, the till is read-only: no new receipts and no new sign-ins. Selling continues as soon as the connection is back. If working offline is switched off on the server, no new receipts are issued on that computer, and the unsent ones are sent by themselves.
