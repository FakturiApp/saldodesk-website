---
title: How do I set up the device and the fiscal printer?
topic: devices
order: 1
related: [prvo-postavuvanje, obuka, bez-internet, smena, kujna-i-shank]
keywords: [device, tablet, printer, fiscal, fiscal printer, simulator, com, port, lock, waiter, kitchen, bar, drawer, clock, time, periodic report, operations, paper, operator, password, till number, deactivate, delete, tax groups]
---
<!-- English translation of src/content/help/express/ured-i-pechatach.md. Translate again when that file changes. -->

Each tablet or computer in the place is set up on its own: what it is, which fiscal printer it prints on, and whether it is locked to the till. The manager sets this up.

## How to get to the setting
Tap ⚙ **Settings** at the top right, the **This device** section, and tap the **This device** button.

If you are not a manager, the till says that a manager sets up the device and offers **Switch person**. The manager signs in with their PIN.

## What is on the This device screen
1. **What this device is** (Express Plus only): **Till**, **Waiter**, **Kitchen** or **Bar**. A device set up as kitchen or bar opens straight on the orders screen. In Express every device is a till, so this question is not there.
2. **Prints on**: the fiscal printer this device prints on. Next to a printer on another computer, a dot shows whether that computer is on. The simulator is marked as a simulator.
3. **Lock to the till**: the employees cannot leave the till for the office from this device.
4. **Training**: practice without real receipts. See [How do I train a new employee without real receipts?](../obuka/)

Tap **Done**. The till goes back to where you opened the screen from, for example **Settings** or **Shift**. **Back** at the top does the same.

If the device has not chosen its own printer, it prints on the default one: **Settings**, the **Devices and printers** section, **Fiscal device**.

## Add a fiscal printer
The owner adds the fiscal printers. The manager does not have the **Add a fiscal printer** button: the till says that the owner adds and sets up the fiscal printers.

1. Tap **Add a fiscal printer** (in **This device** if there is no printer at all, or in **Settings**, the **Devices and printers** section).
2. Choose **A real printer** or **Simulator to try**.
3. Enter a **Name**, for example Till 1.
4. For a real printer, in **Where it is plugged in** enter the port on this computer, for example COM3.
5. Tap **Add**.

The till reads the printer's settings at once. If it fails, the printer is still added. The window stays open and says why, and tells you to check that it is on. Tap **OK**.

A printer plugged into another computer is connected by the installer. The simulator prints nothing and reports nothing: it is only for trying out the till.

## The company's printers: edit, deactivate, delete
In ⚙ **Settings**, the **Devices and printers** section, under **The company's printers** is every fiscal printer of the company, as in the office. Only the owner sees this part.

For each printer it says where it is plugged in or that it is a simulator, which computer it is on, and what its **Tax groups** are, for example 5% → Б · 18% → А. The tax groups are read from the printer itself and are not typed by hand. If they are not read yet, it says **not read yet**.

1. **Edit**: change the **Name**, **Where it is plugged in** (only for a printer on this computer), **Operator (1 to 8)**, **Operator password** and **Till number**, then tap **Save**. The password has 4 to 6 digits. An empty password means the old one stays. The operator, the password and the till number must be the same as in the printer. Three wrong tries block the printer until it is turned off and on again.
2. **Read from the device**: reads the tax groups and the tax number (EDB) from the printer again, for example after the service technician has reprogrammed it.
3. **Deactivate**: the till asks first. A deactivated printer is no longer offered for printing. If it was the default printer, the till no longer prints on it: choose another one in **Fiscal device** and tap **Save**. **Activate** brings it back.
4. **Delete**: only for a printer that has never printed anything, for example one added by mistake. The till asks first. A printer that has printed is not deleted. Deactivate it instead.

## Fiscal printer: state, drawer, time and periodic report
The **Fiscal printer** screen gathers the fiscal printer's work that is not selling. Open it from ⚙ **Settings**, the **Devices and printers** section, with the **State and operations** button.

The company's owner uses this screen. An employee without the right is told who uses it. If the company has several printers, choose the printer at the top. The printer this device prints on is chosen first.

When the screen opens, the till reads each printer once, without printing anything. It says whether a receipt is open on the printer, whether the paper is out or running out, whether the fiscal memory is running out, and whether the printer's clock is not set or runs late or early. It also says which is the printer's last daily report (Z). If there is none of that, it says **The printer was read and is in order.** With **Read the printer again** you read it once more.

A receipt open on the printer is finished from **Receipts**: open the receipt that is not finished and tap **Check the printer**. The till never prints a second receipt.

Every button that makes the printer work asks first and says what will happen. **Cancel** sends nothing.
1. **Open drawer**: opens the till's cash drawer. Nothing is printed.
2. **Set the time**: sets the printer's clock to the time of the computer it is plugged into. No time is typed by hand, and the question says the time that will be written. If that time is wrong, correct the computer's clock first. The owner sets the time. A printer plugged into another computer takes the time only over an https link.
3. **Periodic report**: a report from the fiscal memory for the accountant. Choose **Short** or **Detailed**, then **By date** or **By daily report number**, and enter from when to when. A short report covers at most 366 days or daily reports, a detailed one at most 31. Tap **Print the report** and confirm. Printing may take a few minutes. Meanwhile the other buttons of that printer wait. The day is not closed.

The control report (X) and the daily report (Z) are not on this screen. They are made in **Shift**, and the Z when the shift is closed. When the till works without shifts, both are in **Daily report**.

Under the printer is the **Operations** list: everything done on the printers except receipts, newest first. Tap an operation to see everything about it and who did it. For a daily report the printer's amount and the app's stand side by side. A difference means receipts printed outside SaldoDesk. The owner sees the list.

On a computer working without the server, only the drawer goes from this screen, and only on the printer plugged into that computer. Make the periodic report and the time on the printer's keypad, or when the link is back.

## The shift and the printer
A shift is the cash of one printer. If you change the device's printer, the device sees the shift of the new printer. See [How do I open and close a shift (X and Z)?](../smena/)

> **Important**
> The settings of **This device** are kept on the device itself, in the browser. If the browser's data is deleted or another browser is used, the device needs to be set up again.
