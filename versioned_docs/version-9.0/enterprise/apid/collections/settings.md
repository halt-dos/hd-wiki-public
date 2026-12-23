# Settings

Configure the repository, the pull-request gate and the scans of a collection.

The Settings tab has three sections: **Repository**, **CI/CD** and **Scanning**.

## Repository

The Git repository APID imports and scans for this collection. One repository can be attached to each collection, picked from the [Repositories](../repositories.md) catalog.

![Git repository settings for OWASP Juice Shop in the demo](/img/apid/v9/demo/collection-settings-repository.png)

### How to Use

1. Go to **Stack > APID > Collections** and select a collection.
2. Open the **Settings** tab and select **Repository**.
3. Select the repository and configure the settings below.
4. Click **Save Changes**.

To detach the repository, click **Remove repository**. If the repository is not in the list, connect its account in [Source Control](../source_control.md) or add it on the [Repositories](../repositories.md) page.

### Git Repository

The repository to scan.

```
Accepted values: Repository from the catalog
Default: Blank
```

### Branch

Branch to scan. Defaults to the repository's default branch.

```
Accepted values: String
Default: Repository default branch
```

### Dependency Repositories

Other repositories that the application's code is split across. They are cloned alongside the main repository during the scan.

```
Accepted values: Repositories from the catalog
Default: Blank
```

## CI/CD

Flag pull requests that introduce risk, before they merge.

### How to Use

1. Open the **Settings** tab and select **CI/CD**.
2. Turn on **Gate enabled** and set **Fail on severity** and **New findings allowed**.
3. Choose the **Pull request trigger**.
4. Click **Save Changes**.

### Gate Enabled

Check pull requests into the repository branch.

```
Accepted values: Enabled, Disabled
Default: Disabled
```

### Fail on Severity

New findings and schema changes at this level and above fail the check.

```
Accepted values: Critical, High, Medium, Low
Default: High
```

### New Findings Allowed

Number of new findings tolerated. 0 flags any new finding.

```
Accepted values: Integer, 0 or more
Default: 0
```

### Pull Request Trigger

How pull requests reach APID.

| Trigger | Description |
| --- | --- |
| GitHub App | Pull requests arrive by webhook from the GitHub App. Nothing runs in your repository |
| GitHub Action | A workflow in your repository reports each pull request and posts the result. This is the default |

For the GitHub Action, save the section to generate an action key, then either:

- **Set up automatically**: APID uses the repository token to add the key as the secret `HALTDOS_APID_KEY` and opens a pull request that adds `.github/workflows/apid-gate.yml`. Review and merge it. The token needs write access to Secrets, Contents, Workflows and Pull requests, and Administration write access to register a runner.
- **Set up by hand**: add the action key as the repository secret `HALTDOS_APID_KEY` and add the workflow shown in the console as `.github/workflows/apid-gate.yml`.

By default the workflow runs on a self-hosted runner labelled `haltdos-apid` on an APID node. Turn this off to use your own runner, or a GitHub-hosted runner if the console is reachable from the internet.

:::caution
The action key is a secret. Keep it in the repository secrets and do not publish it.
:::

### Pull Request Checks

The recent evaluations of pull requests. The check labels risk; it does not block the merge by itself unless your branch protection requires it.

| Result | Description |
| --- | --- |
| Pass | The pull request meets the quality gate |
| Would Block | The pull request does not meet the quality gate |
| No Baseline | There is no earlier version to compare with yet |
| Error | The check could not be completed |

Each entry shows the pull request, its branches, the new APIs, new unauthenticated APIs, new findings and the reasons. Pull requests into the repository branch are checked, and merges into it refresh the baseline.

![Pull request quality gate settings for the OWASP Juice Shop test repository](/img/apid/v9/demo/collection-settings-cicd.png)

## Scanning

Which scans run on this collection, and how often.

### How to Use

1. Open the **Settings** tab and select **Scanning**.
2. Select the **Scan types**, set the **Schedule**, and click **Save Changes**.

### Scan Types

What scheduled scans run: API discovery, SAST, SBOM, SCA, AI-BOM, SaaS-BOM and Crypto-BOM. Run a scan on the Overview starts from these and can change them for one run.

```
Accepted values: At least one scan type
```

### AI Confidence Score for SAST Findings

Checks each SAST finding with the AI provider and marks likely false positives. Findings are never changed automatically.

```
Accepted values: Enabled, Disabled
Default: Disabled
```

### Schedule, Timezone and Start Time

How often the scan types above run. Off means nothing runs on a schedule.

```
Accepted values: Off, Daily, Weekly, Monthly
Default: Off
```

![Scan types and schedule for the OWASP Juice Shop test repository](/img/apid/v9/demo/collection-settings-scanning.png)
