# HUMBLE MUSIC — Bug Report & Feedback

- Added a dedicated `/report` page linked from the website footer.
- Added report type, title, description, app version, device/Android version, reproduction steps and additional details.
- Added a FoldSend-inspired animated send button with ready/success and retry states.
- Form validates required fields before continuing.
- Report details are encoded into a prefilled GitHub issue draft for the HUMBLE MUSIC repository.
- The visitor must review and press Submit new issue on GitHub; the website does not claim the report was sent automatically.
- Added responsive layout and matching dark/light theme styles.
- JavaScript syntax check passed.

## Delivery note
Direct background email submission would require a configured server endpoint and delivery credentials. This implementation uses GitHub's issue creation page as a transparent handoff, so no credentials or secrets are embedded in the website.
