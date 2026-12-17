---
title: How do I switch to another user on the same computer?
topic: settings
screens: [settings.tab.accounts, general.profile]
module: null
top: false
related: [nova-smetka, prava-na-smetka, odjaven, moj-profil, dva-chekora]
---
<!-- English translation of src/content/help/smeni-korisnik.md. Translate again when that file changes. -->

When several people work on one computer, you do not have to sign out every time. With **Switch user** you switch over in a few seconds.

1. At the top right, click your name.
2. Click **Switch user**.
3. Click the name of the person who will work.
4. If the app asks, enter their password or PIN and click **Switch**. If the person has two-step verification turned on, the app asks for the password and the **Code from the app** from their phone.

Everything done from that moment on is under the new person's name.

If there is something unsaved on the screen, the app first asks “You have unsaved changes. Continue?”. A new document you started is not lost: when you come back to your account and open the same screen, the app offers to bring it back with **Restore**.

On a computer that works without a link to the server, there is no **Switch user** in the menu under the name. There you switch with **Sign out**, and the next person signs in with their own password.

## What switching asks for: password, PIN or nothing
This is set for each account separately, by someone who manages the accounts:
1. **Settings** → **Accounts**, then **Edit** in the account's row.
2. In **Switch mode**, choose **Password**, **PIN** or **No confirmation (instant)**.
3. Click **Save** under the field.

- **PIN** can be chosen only if the account already has a PIN. Each person sets their own PIN in **My profile**, in **Quick-switch PIN**. See [How do I change my password, PIN, theme or language?](../moj-profil/).
- An account that may manage accounts or settings cannot switch with **No confirmation (instant)**. For it, choose **Password** or **PIN**.
- An account with two-step verification turned on always asks for the password and the code from the phone, whatever is chosen here. See [How do I turn on two-step verification (a code from the phone)?](../dva-chekora/). Next to its user name in **Accounts** it says **2-step**.
- Switching with **PIN** or **No confirmation (instant)** does not start a new sign-in: it is valid until the same time as the sign-in on the computer (how many hours is set in **Settings** → **Company**). After that, someone signs in again with a password. Switching with **Password** is a new sign-in.

## Locking when nobody is working
The app can lock itself when nobody is using it:
1. **Settings** → **Company**, the **Session** section.
2. In **Auto-lock (minutes)**, enter how many minutes. Empty means it does not lock.
3. Click **Save**.

The locked screen says “Locked”. Click your name and enter what it asks for - with two-step verification turned on, the password and the code from the phone - then carry on where you left off.

On a computer that works without a link to the server, the locked screen does not offer names. Click **Sign out** and sign in again with your password. If the computer has been without a link for too long, the screen says so: then after signing out, a new sign-in is possible only when the computer is connected to the server.
