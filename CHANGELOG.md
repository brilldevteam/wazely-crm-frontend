# Changelog

## Ask a QR customer for their number - 2026-12-13

- Add an "Ask for number" button to Contact Overview for QR (WhatsApp Web) chats whose number is hidden. It shows for the owner, the assigned agent and agents allowed to reply to all open conversations.
- Show "Number requested. Waiting for the customer to share it." for 24 hours after a request.
- Refresh the chat list and Contact Overview as soon as the customer shares their number.

## Customer numbers and segments in chat - 2026-12-12

- Add an Assign Segment section to the chat's Contact Overview and a segment filter to the chat list filters.
- Show segment controls only when the agent's team permissions allow them: viewing is needed for the section and the filter, updating to add, and deleting to remove.
- Show the customer's phone number under their name in Contact Overview when WhatsApp shares it, and stop showing WhatsApp's internal ID there.
- Keep a coworker's resolved conversation read-only for agents who can reply to all conversations.
- Show the full permission name on hover in the team permission picker.

## Supervisor conversation controls - 2026-12-10

- Show the message composer on coworker and unassigned open conversations only when the agent's team can reply to all conversations.
- Show conversation transfer controls for supervisors who can reassign any conversation while keeping unrelated coworker actions read-only.

## Live customer privacy - 2026-12-02

- Refresh the open CRM immediately when an agent's Hide Phone Number setting changes so cached customer details are removed without requiring logout or a page reload.

## Shared inbox customer privacy fixes - 2026-12-02

- Clear and refetch cached chats, messages, contact profiles, contacts and Supervisor Live data whenever an agent's Hide Phone Number setting changes, preventing previously visible customer details from remaining in the browser.

## Shared inbox customer privacy - 2026-12-02

- Use stable server-provided customer aliases throughout the shared inbox when Hide Phone Number is enabled.
- Match live conversation updates by internal contact ID instead of customer phone number so masked chats continue updating correctly.
- Refresh Supervisor Live whenever the page is reopened so newly enabled privacy settings cannot leave old customer details visible.

## Supervisor Live View privacy fix - 2026-12-01

- Match the shared inbox privacy setting in Supervisor Live View by hiding customer names and phone numbers from permitted agents who have Hide Phone Number enabled.
- Change the Supervisor Live search guidance for those agents so it no longer suggests searching by customer number.

## Supervisor Live View team permission - 2026-12-01

- Add a selectable View Supervisor Live permission so designated supervisor teams can access the live monitoring page while regular agents remain restricted.

## Report polish - 2026-11-30

- Show agents a clear Access Denied screen when they open a supervisor report link, instead of silently returning them to the dashboard.
- Show channel and status names consistently on report screens (WhatsApp, Instagram, Open, Resolved) to match the downloaded reports.

## UAT fixes 5b - 2026-11-30

- Fix the shift deletion confirmation so assigned-agent counts use the correct singular or plural wording.

## UAT fixes - 2026-11-30

- Improve shift cards with grouped working days, clear all-day labels and correct agent-count wording.
- Improve shift editing on narrow screens by stacking time fields so complete values remain visible.
- Improve the mobile chat header so customer names receive a full row before conversation actions.
- Hide resolve, notes and clear-chat controls when agents inspect a coworker's read-only conversation.
- Show the access-denied screen when agents directly open supervisor report routes.
- Improve supervisor status and channel presentation for easier scanning.

## Report menu names - 2026-11-29

- Show readable names for the Conversation reports, Response time reports, Agent performance reports and Supervisor live view menu items instead of raw translation keys.

## QA fixes 2 - 2026-11-29

- Add direct-page access protection to Supervisor Live View so agents receive the same access-denied experience as other supervisor reports.

## QA fixes - 2026-11-29

- Hide conversation, response-time and agent-performance reports from agent navigation to protect customer details and coworker metrics.
- Add direct-page access protection so agents receive a clear access-denied screen when opening a supervisor report URL.

## Report filters and exports - 2026-11-29

- Add CSV and Excel download actions to conversation, response-time and agent-performance reports.
- Apply the visible date, channel, agent, team and workspace filters to every downloaded report so exported figures match the screen.
- Add clear download progress, success and failure feedback and prevent empty reports from being exported.
- Add a one-click filter reset with an active-filter count that remains usable on narrow mobile screens.

## Supervisor live view - 2026-11-29

- Add a real-time Supervisor Live View showing current conversations, responsible agents and teams, latest messages and attention states.
- Add filters for agent, team, channel, conversation status, assignment status and unanswered conversations.
- Add clear open, unassigned, unanswered and unread indicators so supervisors can prioritize daily work.
- Open monitored conversations in the existing shared inbox without changing their assignment merely by viewing them.
- Restrict navigation to non-agent roles and refresh the view from the existing secure conversation socket events.

## Agent performance reports - 2026-11-29

- Add an Agent Performance Reports page showing assigned and closed conversations, response times and transfers for each agent.
- Add date, channel, agent, team and workspace filtering that matches the other conversation reports.
- Add separate transferred-in and transferred-out figures so supervisors can understand how conversations move between staff.
- Explain that older activity is shown only when the responsible agent was recorded, avoiding misleading performance credit.
- Add analytics-gated navigation and responsive layouts for agent performance reporting.

## Response-time reports - 2026-11-28

- Add a Response Time Reports page with average first response, average reply and average resolution metrics.
- Add a per-conversation table showing response timings, open or closed state and clearly identified unanswered conversations.
- Add date, channel, agent, team and workspace filtering that matches the Conversation Reports page.
- Explain when resolution data is unavailable instead of presenting an estimated value as an exact result.
- Add analytics-gated navigation and responsive layouts for response-time reporting.

## Conversation reports - 2026-11-28

- Add a Conversation Reports page showing new, open, closed, unanswered and unassigned conversation totals.
- Add incoming and outgoing message summaries and a channel-by-channel workload breakdown, including click-to-chat ad referrals.
- Add date, channel, agent and team filters so supervisors can inspect the exact part of the customer-service workload they need.
- Add analytics-gated report navigation and a responsive layout for desktop and mobile screens.

## Shared conversation visibility - 2026-11-28

- Change the conversation inbox so agents can see the full team workload with clear You, agent, department, Waiting and Unassigned ownership labels.
- Add a Mine filter so agents can quickly return to the conversations assigned to them while retaining All, Assigned and Unassigned team views.
- Add a clear read-only state that prevents agents from replying to conversations owned by another agent or not yet assigned to them.
- Improve assignment and waiting labels on narrow mobile screens so responsibility remains visible while agents scan the inbox.

## Agent message translation - 2026-11-28

- Add a dedicated Translate before sending action for customer service agents in the conversation composer.
- Add an original-and-translated message review step so translations are never sent until the agent approves them and presses Send.
- Improve translation language selection, retry behaviour and draft preservation when translation fails or is cancelled.
- Fix incoming-message and composer translation requests to use supported language codes consistently.

## Conversation transfers - 2026-11-28

- Add a conversation transfer dialog for owners and permitted agents with separate searchable Agent and Department destinations.
- Show agent availability and department membership before transfer, support an optional handover note, and explain when department routing will use working shifts and availability.
- Improve conversation transfers on narrow mobile screens and show whether the conversation was assigned immediately or placed in the department queue.

## Out-of-hours reply scheduling - 2026-11-28

- Add a searchable business timezone setting to Working Hours so closed-hours replies use the schedule customers expect regardless of the server location.
- Improve Working Hours guidance to explain overnight schedules and the 12-hour protection against repeated automatic replies.

## Wazely CRM rollout updates - 2026-11-26

### Agent shifts and automatic chat assignment
- Improve the All day control so users can return directly to custom working hours on desktop and narrow mobile screens.
- Change the remaining automatic-assignment guidance to use "Assign Available Agent" consistently instead of describing the selection as random.
- Add an Agent Shifts page (Team Management → Shifts) to create, edit and delete shifts with any IANA timezone, working days, multiple time ranges, overnight ranges and an "All day" option (with "Set hours" to switch back). Deleting uses the standard confirmation dialog and shows how many agents use the shift.
- Add a "Work schedule" (shift) selector to the agent form; inactive shifts are shown as "(inactive)" and explained as pausing automatic assignment.
- Add an Available / Away switch in the header, synced across tabs.
- Agents page: add Shift and Availability columns (Available, Away, Off shift, Offline with last seen) that update live.
- Predefined Actions: add an "Auto-assignment rules" card — chats always wait for an available agent, distribution method (Round-robin / Least open chats) and open chats per agent (No limit / Limit N).
- Chat list: show an amber "Waiting · 2h" label on chats waiting for an agent; agents get a "New chat assigned to you" alert (also right after login).
- Rename the automation step to "Assign Available Agent" and add an "Include business owner" switch (off by default).

### Fixes
- Fix agents whose shift was removed showing a blank Shift column instead of "Any time", and a blank Work schedule picker instead of "No shift" when editing them.
- Fix logout freezing the page: logout now ends the server session, clears saved user data and loads the login page fresh; other open tabs log out too, and expired sessions go to the login page cleanly.
- Keep the live socket reconnecting after a server restart instead of giving up after 5 tries.
- Only mark Predefined Actions settings as saved when the save succeeds.
- Fix QR generate errors, let users see and rename the QR instance name, and stop agents getting alerts for chats that are not theirs.
- Require location name and address in the campaign wizard.
- Fix the login landing page and Contact Import Logs.

### Billing & Plans and Tasks
- Add Monthly / Yearly / One Time tabs to Billing & Plans (always visible when changing plan) and show plans as a feature comparison table.
- Use one readable "Most Popular" badge style on every plan colour and stop the plan slider looping.
- Redesign the Tasks page as three columns matching the WA Chat sidebar.

## WAPI v3.3 custom upgrade - 2026-10-03

- Upgrade the CRM frontend to the WAPI v3.3 vendor release (social media publishing, WhatsApp-formatted template bodies with rich preview, campaign batch stats, inquiry and settings updates).
- Keep all custom features: Wazely login logo, WhatsApp subscription request flow (the v3.3 Midtrans/Mollie checkout changes do not apply), searchable country code selects, +94 default contact code, campaign paused badge and "Completed with errors" label, and the custom favicon handling.
- Combine the Text Direction (RTL/LTR) control with the new WhatsApp formatting so direction and bold/italic/strikethrough both survive saving and reloading a template.

## WAPI v3.2 custom upgrade - 2026-07-16

- Upgrade the CRM frontend to the complete WAPI v3.2 vendor release.
- Add refreshed campaign, chat, Google Forms, ecommerce-product, Google Meet, chatbot-assignment, announcement, and integration interfaces.
- Preserve the searchable country-code selector, permission select-all, campaign failure presentation, media validation, carousel upload mapping, and dynamic favicon/base-path handling.
- Upgrade the application to Next.js 16.2 and regenerate the dependency lockfile.

## Unreleased

- Replace the customer subscription gateway checkout with a WhatsApp plan-request flow to +97460007544, allowing customers to send their receipt for super-admin verification and manual plan activation.
- Add a dedicated light-mode Wazely CRM logo for mobile login screens and match its visible size with the dark-mode logo across small viewports.
- Add reliable Location-header selection, a map-style preview, an interactive campaign location picker, and required coordinate validation.
- Prevent Location headers from silently reverting to Text when editing templates.
- Add a Text Direction (RTL/LTR) toolbar control to the Message Body editor, so Arabic/Hebrew and other right-to-left content can be set explicitly per paragraph and is preserved through plain-text delivery to WhatsApp via invisible Unicode direction marks, with the live preview matching the editor exactly.
- Fix the campaign status badge staying on "Sending" (with a spinning icon) after a campaign is paused, by showing a dedicated "Paused" state whenever a sending campaign has been paused.
- Fix Coupon Code marketing templates silently saving as Standard by requiring a valid Copy Code button before the template can be saved, instead of allowing it to save with no button or an invalid placeholder example.
- Use the searchable country-code dropdown (flag + dial code) for phone number fields in the WhatsApp Short Link form, the widget's WhatsApp number field, and the webhook merchant recipient numbers, matching Agent Management.
- Require the correct media attachment before submitting a WhatsApp media-template campaign.
- Keep explicit carousel card upload indexes and prevent unresolved browser blob URLs from being submitted.
- Show partially failed campaigns as "Completed with errors" instead of marking the entire campaign as failed.
