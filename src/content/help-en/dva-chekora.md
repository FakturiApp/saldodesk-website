---
title: How do I turn on two-step verification (a code from the phone)?
topic: settings
screens: [general.profile]
refusals: [auth.two_step_wrong, auth.two_step_expired, accounts.two_step_on_already, accounts.two_step_not_started, accounts.two_step_off_already]
module: null
top: false
related: [moj-profil, zaboravena-lozinka, smeni-korisnik, odjaven]
---
<!-- English translation of src/content/help/dva-chekora.md. Translate again when that file changes. -->

With two-step verification, at every sign-in, after the password, the app also asks for a six-digit code from an app on your phone. Someone who learned your password cannot get in without your phone. It is not required - everyone decides for their own account.

You need an authenticator app on the phone: Google Authenticator, Microsoft Authenticator, Aegis, 2FAS or any other. It shows a code that changes every 30 seconds.

## Switch it on
1. At the top right, click your name, then **My profile**.
2. In **Two-step verification**, click **Switch on**.
3. In **Current password**, enter your password and click **Continue**.
4. A QR code is shown. In the app on your phone, add an account and scan it. If it cannot be scanned, copy the key written under it.
5. In **Code from the app**, enter the six digits your phone shows and click **Switch on**.

It says **On**. Every other device where you were signed in with this account is signed out - you sign in there again, with the code.

> **Important**
> Also make yourself a **Recovery code** in the same **My profile**, and keep it on paper. If you lose your phone, you get back in by yourself with it.

## Sign in with the code
1. On the sign-in page, enter the username and the password, then **Sign in**.
2. **Two-step verification** opens. In **Code from the app**, enter the six digits from the phone.
3. Click **Confirm**.

You have 5 minutes to enter the code. If they pass, the app says “The sign-in ran out before the code was typed. Type your username and password again.” - sign in from the start. With **Back** you return to the password.

**Switch user** on an account with two-step verification on asks for the password and the code from that person's phone - see [How do I switch to another user on the same computer?](../smeni-korisnik/).

## Switch it off
1. In **My profile**, in **Two-step verification**, in **Current password**, enter your password.
2. In **Code from the app**, enter the current code from the phone.
3. Click **Switch off**. It says **Off**.

## I lost my phone
On the sign-in page, on the screen for the code, click **I lost my phone** - the app says what you can do:
- With the recovery code: click **Back**, then **Forgot your password?**. The code sets a new password and switches two-step verification off - see [I forgot my password. How do I get back in?](../zaboravena-lozinka/).
- Without the code: ask someone with the **Manage accounts** right to reset your password. The reset also switches two-step verification off.

Then switch it on again in **My profile**, with the new phone.

In **Settings** → **Accounts**, next to the username of everyone who has it on, it says **2-step**.

## If it does not work
- “The code is wrong or has already been used. Check that the time on your phone is right.” - enter the next code the phone shows. If that one does not work either, switch on automatic time on the phone: the code depends on the exact time.
- “Too many tries with the code.” - after ten wrong codes in one day, the account takes no code until 24 hours have passed. Until then, get in with the recovery code or ask for a reset, as above.
- “Wrong current password.” - the password in **Current password** is not right.
- “Start switching it on first: type your password and scan the QR code with the app on your phone.” - start again from **Switch on** and scan the new QR code. Delete the account you added earlier from the phone: its code is no longer valid.
- “Two-step verification is already on.” or “Two-step verification is not on.” - another device on your account has switched it on or off in the meantime. Refresh the page.
