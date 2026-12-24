# Settings

Configure how traffic on an endpoint is handled.

The Settings tab has four sections: **General**, **Collections**, **Scanning** and **CI/CD**.

## General

The host this endpoint answers for, and what identifies it.

![DVWA endpoint General settings in the demo](/img/apid/v9/demo/endpoint-settings-general.png)

### How to Use

1. Go to **Stack > APID > Endpoints** and select an endpoint.
2. Open the **Settings** tab and select **General**.
3. Configure your settings and click **Save Changes**.

### Domain

The host this endpoint answers for.

```
Accepted values: Domain name
Default: Blank
```

### Aliases

Other host names this endpoint also answers for. Traffic to an alias is treated like traffic to the domain.

```
Accepted values: Domain names
Default: Blank
```

### Tags

Labels used for search and filters.

```
Accepted values: String
Default: Blank
```

### Certificates

SSL certificates the Traffic sensor uses to decrypt this endpoint's HTTPS traffic.

```
Accepted values: Certificates
Default: Blank
```

:::note
A certificate only decrypts TLS 1.2 traffic that uses RSA key exchange. For TLS 1.3 and TLS 1.2 with ECDHE, install an [Agent](./agent.md) or use the Log sensor.
:::

### Live Traffic Retention (days)

Deletes Live traffic entries that have not been seen for this many days, on the management node and every APID machine.

```
Accepted values: 0 - 3650. 0 keeps everything
Default: 0
```

## Collections

Decide which part of the traffic belongs to which collection. A binding sends every request whose path starts with a URI to a collection.

### How to Use

1. Open the **Settings** tab and select **Collections**.
2. Click **Add binding**.
3. Configure your settings and click **Save binding**.

To split one endpoint between several applications, add one binding per path.

![Repository binding settings for the DVWA endpoint in the demo](/img/apid/v9/demo/endpoint-settings-collections.png)

### URI

Requests whose path starts with this URI belong to the collection.

```
Accepted values: Path starting with /, for example /api/v1
Default: Blank
```

### Collection

The collection these requests are attributed to.

```
Accepted values: Collection
Default: Blank
```

### Version

The scanned commit running for this endpoint, if known.

```
Accepted values: Version
Default: Not specified
```

## Scanning

The DAST scan schedule, the cool-off period and the scan profile of the endpoint. Each part is saved with its own **Save** button.

![DVWA scan schedule and cool-off controls in the demo](/img/apid/v9/demo/endpoint-settings-scanning.png)

### Scan Schedule

Choose the application you manage and when to scan it. APID keeps every run in the scan history.

| Field | Description | Accepted values | Default |
| --- | --- | --- | --- |
| Target | URL of the application to scan | URL | `https://<endpoint domain>` |
| Schedule | How often the scan runs | Run once, Hourly, Daily, Weekly, Monthly | Run once |
| Repeat every | Number of intervals between scans | 1 - 100 | 1 |
| Timezone | Timezone of the start time | Timezone | Browser timezone |
| Start time | When the first scan runs | Date and time | Current time |

### Cool-off Period

Times when the endpoint must not be scanned. Scans due during a cool-off wait until it ends, and running scans pause and resume.

- **Recurring windows** repeat every week on the selected days, for example business hours.
- **Freeze periods** happen once, between two dates, for example a release week.

### Scan Types

Active scans send test requests to the target. Select at least one.

| Scan type | Finds |
| --- | --- |
| Remote File Inclusion | Inclusion of files from other servers |
| Server-side Validations | Input that is only validated in the browser |
| Path Traversal | Access to files outside the intended folder |
| Source Code Disclosure | Exposure of application source code |
| Cross-site Scripting | Injection of scripts into pages |
| SQL Injection | Injection into database queries |
| Command Injection | Execution of operating system commands |
| External Redirect | Redirects to other websites |
| Buffer Overflow | Memory handling errors |
| Parameter Tampering | Manipulation of request parameters |
| CRLF Injection | Manipulation of response headers |
| Scripting | Additional custom script rules |
| Format String Error | Unsafe handling of formatted text |
| Directory Browsing | Directory listings visible to users |

### Scope

How far a scan crawls and how hard it tests.

| Field | Description | Accepted values | Default |
| --- | --- | --- | --- |
| Depth limit | How many links deep the scan follows | 1 - 1000 | Blank |
| Attack strength | How many requests are sent per test | Low, Medium, High, Insane | Low |
| Include subdomains | Also scan subdomains of the target | Enabled, Disabled | Disabled |
| Included URLs | Only these URLs are scanned. Empty means the whole target | URLs | Blank |
| Excluded URLs | Never scanned, for example logout or delete pages | URLs | Blank |
| Excluded parameters | Query or body parameters that are never fuzzed | Parameter names | Blank |
| Excluded HTTP methods | Methods the scanner never sends | HTTP methods | Blank |
| Max requests | Total request limit. 0 means unlimited | Integer | 0 |
| Requests per second | Maximum outbound request rate | Integer | 10 |
| Max concurrent requests | Requests in flight at the same time | Integer | 4 |

### Website Login

Lets the scan sign in through a web form to reach pages behind the login.

| Field | Description |
| --- | --- |
| Sign in before scanning | The scan logs in with the details below first |
| Login URL | Page the login form is posted to |
| Username field / Password field | Names of the username and password inputs |
| Username / Password | The account the scan signs in with |
| Verification tag | Text that only appears once signed in, such as Logout |
| CSRF field | Name of the anti-CSRF token input, if the form has one |
| Extra request parameters | Additional fields sent with the login request |

### API Auth

Lets the scan call APIs that need a token. Choose how the scan gets its token:

- **Use an existing token**: paste a token, and set the header name (default `Authorization`) and prefix (default `Bearer`).
- **Sign a JWT**: the scan signs its own token with the algorithm and signing key your API expects. Optionally set the key ID, issuer, subject, audience, extra claims and token lifetime. The scan renews the token before it expires.
- **Identity provider**: the scan gets a token from your identity provider with client credentials or a username and password. Enter the issuer URL or token URL, client ID, client secret and optional scopes.

If both Website login and API Auth are on, the scan uses API Auth.

:::tip
Use a dedicated test account with the least privileges needed for scanning.
:::

### Fingerprint

What the target runs. The scan skips tests that do not apply, so it is faster and quieter. All options are optional: operating systems, databases, web servers and languages.

## CI/CD

Run this endpoint's DAST scan after each deployment, using the scan profile from the Scanning section.

| Field | Description |
| --- | --- |
| Scan on deploy | Queue a DAST scan of the endpoint when a deployment is reported |
| Trigger | What starts the scan: a **Deploy webhook** called from your deployment pipeline, or a **Merge into the repository branch** reported by the GitHub Action of a bound collection |
| Scheme | Protocol the deployed endpoint answers on |
| Path | Where the scan starts on the endpoint |

With the deploy webhook, save the section to generate a deploy key. Add it to the repository secrets as `HALTDOS_APID_DEPLOY_KEY` and add the step shown in the console to your deployment workflow, after the deploy step.

:::note
Select at least one scan type in the Scanning section, or deployments are rejected.
:::

![DVWA deployment scanning controls in the demo](/img/apid/v9/demo/endpoint-settings-cicd.png)
