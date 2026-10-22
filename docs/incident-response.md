# Personal data breach: incident response runbook

> [REVIEW: legal] Timelines and the content of intimations must be checked against the DPDP Rules, 2025 by a lawyer or CA before launch.

**Owner:** [PLACEHOLDER: incident lead]
**Deputy:** [PLACEHOLDER: deputy]
**Grievance Officer:** see `config/site.ts`.

A personal data breach is any unauthorised processing, accidental disclosure, acquisition, sharing, use, alteration, destruction or loss of access to personal data that compromises its confidentiality, integrity or availability.

## 1. Detect

**Where incidents surface:**

- **Application logs.** Look for `security.*` events, for example `security.origin_rejected`, `security.rate_limited` and `security.turnstile_failed`, and for spikes in `*.failed`.
- **The `audit_log` table.** Look for unexpected `admin.file_download` entries and for any purge anomalies.
- **Hosting provider alerts.**
- **Dependabot or `npm audit` advisories.**
- **Reports to the `security.txt` contact.**

**On first report:**

1. Open an incident record with the time detected, the reporter, and what is known.
2. Start a timeline. Every action from here gets a timestamp.

## 2. Contain (target: within 1 hour)

| Situation                                | Action                                                                                                                       |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Leaked encryption key                    | Rotate `DATA_ENCRYPTION_KEY`. Re-encrypt data with the new key (the migration script is a phase 2 item). Revoke old backups. |
| Leaked `HASH_KEY`                        | Rotate it. All signed admin links become invalid immediately.                                                                |
| Leaked `CRON_SECRET` or `RESEND_API_KEY` | Rotate it at the provider and in the environment.                                                                            |
| Compromised server                       | Take the instance out of rotation, snapshot it for forensics, then redeploy from a clean build.                              |
| Malicious upload                         | Delete the `.enc` file and its `submissions` row, and check the `scan` field on recent applications.                         |
| Abuse of a form                          | Tighten the limits in `lib/rate-limit.ts` or block at the edge (WAF).                                                        |

Preserve evidence: logs, the `audit_log` table, and disk snapshots. Do not delete anything except to stop active harm.

## 3. Assess (target: within 24 hours)

- What data was involved? Use `kind` in `submissions` to tell enquiries, applications, data rights requests and consent records apart.
- How many Data Principals are affected?
- Was the data encrypted, and were the keys exposed?
- What is the likely consequence for the affected people?

## 4. Intimate

### 4a. Affected Data Principals: without delay

Send through the email address on record. Use plain language.

```
Subject: Important: a security incident involving your information

Dear [Name],

On [date], we became aware of [brief description of what happened]. The information involved was [categories, e.g. your name, email address and the message you sent us on (date)].

What this may mean for you: [likely consequences, in plain terms].

What we have done: [containment and mitigation steps].

What you can do: [e.g. be alert to emails claiming to be from us; we will never ask for passwords or payment details by email].

If you have questions, contact our Grievance Officer, [name], at [email], quoting reference [INC-XXXX].

[Name], [Designation]
FinBridge Advisors
```

### 4b. Data Protection Board of India

There are two stages:

1. **Initial intimation, without delay.** Describe the breach: its nature, extent, timing, location and likely impact.
2. **Detailed report within 72 hours** of becoming aware, or a longer period if the Board allows.

```
To: Data Protection Board of India  [PLACEHOLDER: current submission channel]
Data Fiduciary: FinBridge Advisors, Tapasya, Arun Nagar, Rewa, Madhya Pradesh 486001
Contact: [Grievance Officer name, email, phone]
Incident reference: INC-XXXX

1. Description of the breach (nature, extent, timing, location):
2. Date and time of occurrence and of detection:
3. Categories and approximate number of Data Principals affected:
4. Categories of personal data affected:
5. Likely impact on Data Principals:
6. Facts and circumstances, and the broad cause:
7. Measures taken or proposed to mitigate risk:
8. Findings about the person responsible (if known):
9. Remedial measures to prevent recurrence:
10. Report of intimations made to affected Data Principals (date, channel, count):
```

## 5. Recover and review

- Fix the root cause. Add a regression test where one is possible.
- Within 14 days, write a post-incident review covering the timeline, the root cause, what worked and the actions taken, each with an owner and a date.
- Update this runbook and `SECURITY.md`.

## 6. Drills

Run a tabletop exercise every 6 months, for example "a CV link was forwarded outside the firm" or "the server disk was copied". Record the date and the lessons learned below.

| Date          | Scenario | Lessons |
| ------------- | -------- | ------- |
| [PLACEHOLDER] |          |         |
