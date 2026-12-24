# Getting Started

Set up Haltdos APID from start to finish.

## Overview

These are the steps to start discovering and protecting your APIs, in order. Steps 1 to 4 are required. The others add more capabilities and can be done at any time.

| Step | What you do | Required |
| --- | --- | --- |
| 1 | Configure the sensors | Yes |
| 2 | Create a collection | Yes |
| 3 | Add an endpoint and configure it | Yes |
| 4 | Bind the collection to the endpoint | Yes |
| 5 | Connect source control and attach a repository | Optional |
| 6 | Scan the endpoint for vulnerabilities (DAST) | Optional |
| 7 | Check pull requests and deployments (CI/CD) | Optional |
| 8 | Connect a WAF | Optional |

## Step 1: Configure the Sensors

Sensors are where APID learns about live traffic. Configure at least one.

1. Go to **Stack > APID > Sensors**.
2. For traffic mirrored to the appliance, use the **Traffic sensor**. Under **Listeners**, type each TCP port your applications use, such as `80` or `443`, and press Enter. Click **Save**.
3. For access logs sent by a WAF or web server, use the **Log sensor**. Click **Add log sensor**, choose the **Source type**, enter the UDP address and port to listen on, for example `0.0.0.0:9000`, and click **Add log sensor**.
4. Configure the WAF or web server to send its access logs to that address.

See [Sensors](./sensors.md) for details.

:::tip
For HTTPS traffic that the Traffic sensor cannot decrypt, such as TLS 1.3, install an [Agent](./endpoints/agent.md) on the servers after Step 3.
:::

![Log and traffic sensor setup in the demo](/img/apid/v9/demo/sensors.png)

## Step 2: Create a Collection

A collection holds the APIs of one application.

1. Go to **Stack > APID > Collections**.
2. Click **New collection**.
3. Enter a name, for example the name of the application.
4. Click **Add collection**.

See [Collections](./collections/collections.md) for details.

![Demo Repositories page with OWASP test repositories](/img/apid/v9/demo/repositories.png)

## Step 3: Add and Configure an Endpoint

An endpoint is the host name at which your application's traffic arrives.

1. Go to **Stack > APID > Endpoints** and click **Add endpoint**.
2. Enter the domain, for example `api.example.com`. It must be the host name that clients use in their requests.
3. Click **Add endpoint**.
4. Open the endpoint and go to **Settings > General**.
5. In **Aliases**, add any other host names the application answers for.
6. If the application is served over HTTPS and the Traffic sensor should decrypt it, select its certificate in **Certificates**.
7. Click **Save Changes**.

If your host is already listed in **Shadow Services**, click **Add endpoint** on its row instead.

See [Endpoints](./endpoints/endpoints.md) for details.

![General settings on the DVWA demo endpoint](/img/apid/v9/demo/endpoint-settings-general.png)

## Step 4: Bind the Collection to the Endpoint

APID decides which collection a request belongs to from the start of its path. Traffic that is not bound to a collection does not appear in the endpoint's analytics.

1. Open the endpoint and go to **Settings > Collections**.
2. Click **Add binding**.
3. Enter the **URI**. Use `/` for all requests to the endpoint, or a path such as `/api/v1` for only part of it.
4. Select the **Collection**.
5. Optionally enter the **Version**: the scanned commit that is running.
6. Click **Save binding**.

To split one endpoint between several applications, add one binding per path, each with a different collection.

![Repository binding settings and Add binding control in the demo](/img/apid/v9/demo/endpoint-settings-collections.png)

### Check That Traffic Is Discovered

Send some requests to the application and wait about a minute, because statistics are summarized every minute. Then check:

- **Endpoints > your endpoint > Overview**: the charts show your traffic for the selected time range.
- **Endpoints > your endpoint > Inventory > Live traffic**: the APIs that were called, with their methods, hits and authentication.
- **Shadow Services**: your host is no longer listed.

If nothing appears:

| Check | Fix |
| --- | --- |
| The collection is not bound | Complete Step 4 |
| The traffic does not reach a sensor | Make sure the port is listed under the Traffic sensor and the traffic is mirrored to the appliance, or that the logs are sent to the Log sensor address |
| The application uses HTTPS | Add the certificate in Step 3, or install an Agent. Shadow Services shows these hosts as encrypted |
| Requests use another host name | Add it as an alias in Step 3 |
| The time range is wrong | Select a range that includes the requests and refresh |

## Step 5: Attach the Source Code Repository (Optional)

A repository scan lists the APIs defined in the code, finds code weaknesses and vulnerable libraries, and is the baseline for shadow, zombie and orphan detection.

1. Go to **Stack > APID > Integration > Source Control** and connect your GitHub, GitLab or Bitbucket account, or a self-hosted Git server. To add a single repository without connecting an account, click **Add Repo** on the Repositories page.
2. Open the collection and go to **Settings > Repository**.
3. Select the repository and the branch, add any dependency repositories, and click **Save Changes**.
4. In **Settings > Scanning**, choose the scan types and a schedule, and click **Save Changes**.
5. To scan now, open the collection's **Overview** and use **Run a scan**.

See [Collection Settings](./collections/settings.md).

![Repository settings for OWASP Juice Shop in the demo](/img/apid/v9/demo/collection-settings-repository.png)

## Step 6: Scan for Vulnerabilities (Optional)

1. Open the endpoint and go to **Settings > Scanning**.
2. In **Scan schedule**, check the **Target**, choose how often the scan runs and when it starts, and click **Save**.
3. Select the **Scan types** and adjust **Scope**. If the application needs a login, fill in **Website login** or **API Auth**. Click **Save** in each section.
4. Optionally add a **Cool-off period** for times the endpoint must not be scanned.

Findings appear under **Vulnerabilities**. See [Endpoint Settings](./endpoints/settings.md).

![Scan schedule on the DVWA test endpoint](/img/apid/v9/demo/endpoint-settings-scanning.png)

## Step 7: Check Pull Requests and Deployments (Optional)

- **Pull requests:** open the collection, go to **Settings > CI/CD**, turn on **Gate enabled**, choose how pull requests reach APID (GitHub App or GitHub Action), and click **Save Changes**.
- **Deployments:** open the endpoint, go to **Settings > CI/CD** and turn on **Scan on deploy** to run the DAST scan after each deployment.

See [Collection Settings](./collections/settings.md) and [Endpoint Settings](./endpoints/settings.md).

![Deployment scanning settings for the DVWA test endpoint](/img/apid/v9/demo/endpoint-settings-cicd.png)

## Step 8: Connect a WAF (Optional)

1. Go to **Stack > APID > Integration > WAF Integration** and click **Add integration**.
2. Enter a name, select the WAF, and enter the WAF console address, stack id and API token.
3. Click **Save integration**.

See [WAF Integration](./integration.md).

![WAF Integration page in the demo](/img/apid/v9/demo/waf-integration.png)

## After Setup

- **Incidents** shows dropped and recorded requests, upstream errors and server health changes.
- **Suggestions** lists recommended WAF rules and virtual patches.
- **Tasks** tracks the findings assigned to your team.
- **Change Tracking** on each endpoint shows schema changes and zombie, shadow and orphan APIs.
