---
sidebar_position: 7
---

# Tasks

Track the scans and imports that APID runs in the background.

---

### Overview

APID does most of its work as background tasks: scanning repositories, checking dependencies, testing running APIs and importing specifications. The Tasks page lists every task with its type, target, status and timing, so you can see what is running, what is scheduled and what failed.

Tasks start on demand, on a schedule, or from a CI/CD pipeline through the REST API.


![Tasks](/img/apid/tasks.png)

### How to Use:

1. Go to **Stack** > **APID** > **Tasks**.
2. Use the filters to narrow the list by task type or status.
3. Click a task to see its details and result.
4. To run a failed task again, click **Retry**. To stop a task that is queued or running, click **Cancel**.

### Task Types

| Type | Description |
| --- | --- |
| **Repository Scan** | Clones a [repository](./repositories.md) and extracts its endpoints, code findings and SBOM |
| **SCA Scan** | Matches the components of the [SBOM](./collections/sbom.md) against known vulnerabilities |
| **DAST Scan** | Sends test requests, with or without logging in, to a running application to confirm vulnerabilities. See [DAST Scan](./endpoints/dast_scan.md). |
| **Pull Request Check** | Scans a pull request reported by the GitHub Action and gives it a result. See [CI/CD](./collections/settings.md#cicd). |
| **Postman Import** | Imports a Postman collection through the Postman API or from an uploaded export |
| **OpenAPI Import** | Imports an OpenAPI or Swagger specification |
| **Retest** | Repeats the exact check that raised a finding to confirm that it has been fixed |

### Task Status

| Status | Description |
| --- | --- |
| **Queued** | The task is waiting to start. |
| **Running** | The task is in progress. |
| **Completed** | The task finished successfully. Its results are shown under the collection or endpoint. |
| **Failed** | The task could not be completed. Open it to see the reason, for example an unreachable repository or an invalid access token. |
| **Cancelled** | The task was stopped before it finished. |

### Description:

Every task shows the following details.

##### **Target**

The repository, collection or endpoint the task runs against.

##### **Trigger**

How the task was started: **Manual**, **Scheduled** or **Pipeline**.

##### **Started / Finished**

When the task started and when it finished. Running tasks show the time elapsed.

##### **Result**

A summary of what the task found, for example the number of endpoints discovered or new findings raised.

:::tip
To be told when a scheduled scan completes or a task fails, set up email alerts from the console's notification settings.
:::
