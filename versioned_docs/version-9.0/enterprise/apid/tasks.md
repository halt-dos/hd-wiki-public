# Tasks

Findings assigned to people, and what they have closed.

## Overview

A task is a finding assigned to a person with a due date. Tasks are created from a collection's [Findings](./collections/findings.md) or an endpoint's [Vulnerabilities](./endpoints/vulnerabilities.md), one task per finding. The Tasks page shows what is open, what is overdue and what each person has closed.

| Measure | Description |
| --- | --- |
| Open | Tasks not yet closed |
| Overdue | Open tasks past their due date |
| Closed | Tasks closed in the selected period |
| Critical + High closed on time | Share of critical and high tasks closed by their due date |
| Avg days to close | Average time from assignment to closing |

![Demo task dashboard with assignee and finding records omitted](/img/apid/v9/demo/tasks.png)

## How to Use

1. Go to **Stack > APID > Tasks**.
2. Select the **Period**, for example Last 30 days, and a person in **Assigned to**, or Everyone.
3. Search by finding, file, package or collection, and filter by status.
4. Click a task to see its finding, note and timeline.

To include findings that were accepted, snoozed or suppressed, turn on **Show accepted, snoozed or suppressed**.

## Description

### Assign To

Who fixes the finding. The finding moves to In progress.

```
Accepted values: User
Default: Blank
```

### Due On

The day the fix is expected.

```
Accepted values: Date
Default: Blank
```

### What to Do

A note kept in the finding's history, for example "Upgrade to the fixed version".

```
Accepted values: String
Default: Blank
```
