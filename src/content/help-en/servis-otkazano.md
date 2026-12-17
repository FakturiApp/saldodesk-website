---
title: The client cancelled or the device cannot be repaired. What do I do?
topic: service
screens: [service.ticket.view, service.window.bad_ending, service.board.workshop]
refusals: [service.draft_fiscal_sent, service.drop_draft_holds_fee, service.ticket_bills_nothing]
module: service
top: false
related: [servis-nalog, servis-naplata, servis-tabla, servis-ispravi]
---
<!-- English translation of src/content/help/servis-otkazano.md. Translate again when that file changes. -->

A ticket can also end without a repair:
- **Cancelled**: the client changed their mind. The button is there in every status.
- **Unrepairable**: the device cannot be repaired. The button is there in **Diagnosing** and **In repair**.
- **Abandoned**: the device has been repaired, but the client did not come to pick it up. The button is there only in **Ready**.

## End the ticket
1. On the ticket, click **Cancelled**, **Unrepairable** or **Abandoned**.
2. The app asks “The ticket is closed for good, with no way back. Continue?”. Click **Confirm**.

This cannot be undone. The lines, the prices and the money of a finished ticket can no longer be changed, and a mistake in the text is corrected with **Edit** (see [I made a mistake on a service ticket. How do I correct it?](../servis-ispravi/)).

> **Important**
> **Cancelled** and **Unrepairable** charge nothing, except the diagnostic fee if the client wants to pay it.

## If the fee has not been paid
After you confirm, the app asks “The diagnostics … has not been paid. Bill it with an invoice?”.
- **Yes, bill it**: an invoice is issued with only the fee. If the ticket has a draft invoice, that very draft is issued, and the other lines are taken off it. The parts do not leave stock.
- **No**: the fee is not charged. If the ticket has a draft invoice, the app then asks whether to delete the draft (see below).

After **Yes, bill it**, the app still asks about the draft fiscal receipt, if there is one: the fee is on the new invoice, and that draft can no longer be printed.

The question does not appear if the fee is already on an issued invoice, or on a fiscal receipt that is printed or may be printed (printing is in progress or the device needs checking). A draft fiscal receipt does not count: it can be deleted when the ticket ends, so the question appears. A fiscal receipt whose printing failed does not count either: it printed nothing, and after the ticket ends it can no longer be printed, so the question appears. Only an account with the **Generate documents** permission sees it.

## A draft invoice or a draft fiscal receipt
**Cancelled** and **Unrepairable** charge nothing, so the ticket's draft can no longer be issued. The same goes for a fiscal receipt of the ticket whose printing failed: it is no longer printed. If its receipt was left open on the fiscal printer, it is finished as it is in **Fiscal till**, and the fiscal receipt stays failed. If the ticket has a draft invoice or a draft fiscal receipt, the app asks “Delete the draft invoice?” or “Delete the draft fiscal receipt?” (if it has both, “Delete the draft invoice and the draft fiscal receipt?”).
- **Yes, delete**: the draft is deleted together with ending the ticket. The ticket's history says which draft was deleted.
- **No**: the draft stays in **Documents**.

Only an account with the **Generate documents** or **Delete & cancel** permission sees the question. An account that can delete, but does not bill, is not asked while the fee is unpaid: the draft may carry the fee, and that account was not asked about the fee. A draft fiscal receipt that was already sent to the fiscal device is not deleted. The app says so; end the ticket again and answer **No**.

## The device is still with you
After **Unrepairable** or **Cancelled**, the device stays with you. The ticket says “The machine is still with us: waiting for the client to pick it up.”
1. When the client comes for the device, click **Handed back to the customer**.
2. Write who is taking the machine and click **Confirm**.

<figure class="shot"><span class="shot-frame" style="aspect-ratio:1280/560"><img src="/help-img/en/service-predadeno.webp" alt="The Handed back to the customer button" width="1280" height="560" loading="lazy" decoding="async"><span class="shot-ring" style="left:52.33%;top:62.37%;width:17.20%;height:6.43%"></span><span class="shot-tag is-above is-left" style="bottom:37.63%;right:39.07%">Click here</span></span><figcaption>The Handed back to the customer button</figcaption></figure>

Until it is handed back, the machine is counted in the **In the shop** tile and sits in the **Awaiting pickup (unrepaired)** column on the **Workshop** board. See [Where do I see all the service tickets?](../servis-tabla/).

## If the ticket has an issued invoice
With **Cancelled** and **Unrepairable**, the window “The invoice still bills for the work” opens. Choose:
- **Withdraw the invoice**: if the invoice has not been sent to UJP (the Public Revenue Office). The goods go back into stock, and what was paid becomes an advance. Then the ticket is ended.
- **Storno**: if the customer has already decided on the invoice in UJP.
- **Keep the invoice**: if the client pays after all. The ticket is ended, and the invoice stays issued. Only an account with the **Generate documents** permission can do this.

If the invoice has been sent to UJP and the customer has not answered yet, there is no button to reverse it. It says “Sent to UJP. Wait for the customer to accept it (or for the deadline to pass). Then Storno is possible. UJP abolished cancelling.” Wait for the answer, then click **Cancelled** or **Unrepairable** again.

If the button to reverse it is not there and it says “You do not have permission to reverse the invoice”, ask the administrator.

With **Abandoned**, the invoice stays issued by itself: the work is done and the parts are in the device.

## A repaired device that nobody picked up
The app never marks a device **Abandoned** by itself. To find such devices: in **List**, click **Columns & filters**, **+ Add filter**, choose **Past the deadline: awaiting pickup** and click **Yes**. These are the repaired devices whose legal deadline has passed.
