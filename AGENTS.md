<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# GuestBook Setup

## Google Sheets + Apps Script

1. Create a Google Sheet with columns: `Timestamp | Name | Message | Approved`
2. Go to Extensions > Apps Script, paste `guestbook-apps-script.gs`
3. Replace `YOUR_GOOGLE_SHEET_ID` with your Sheet's ID (from the Sheet URL)
4. Deploy > New deployment > Web app (Execute as: Me, Access: Anyone)
5. Copy the deployment URL
6. In `src/app/guestbook.tsx`, replace `YOUR_SCRIPT_ID` with your deployment's script ID

## Approving comments

Set "Yes" in the Approved column of the Sheet — approved comments appear on the site.
