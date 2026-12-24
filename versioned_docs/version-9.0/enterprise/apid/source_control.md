# Source Control

Connect GitHub, GitLab and Bitbucket so APID can read your repositories.

## Overview

A source control connection lets APID list your repositories in the [Repositories](./repositories.md) catalog and clone them for scanning, without entering a token on each collection. APID only reads repositories; it never writes to them, except to open a pull request for the CI/CD setup if you ask it to.

You can connect:

- **GitHub, GitLab or Bitbucket** accounts or organizations, through the provider's app installation or sign-in.
- **Self-hosted servers**: GitHub Enterprise Server, GitLab Self-Managed or Bitbucket Data Center, with a server URL, user name and access token.

![Source Control integration controls in the demo, with connected accounts omitted](/img/apid/v9/demo/source-control.png)

## How to Use

1. Go to **Stack > APID > Integration > Source Control**.
2. Choose the provider and follow its sign-in or installation.
3. For a self-hosted server, choose **Connect self-hosted server** and fill in the fields below.
4. The connection appears in the list with its source, account, who connected it and its status. Its repositories appear on the Repositories page.

To remove a connection, click **Disconnect** on its row.

## Description: Self-hosted Server

### Server

The Git server software.

```
Accepted values: GitHub Enterprise Server, GitLab Self-Managed, Bitbucket Data Center
Default: Blank
```

### Server URL

The address the server is reached at.

```
Accepted values: URL starting with http:// or https://
Default: Blank
```

### Username

The user the token belongs to, used to clone.

```
Accepted values: String
Default: Blank
```

### Access Token

A token with read access to the repositories.

```
Accepted values: String
Default: Blank
```

### GitHub App

For GitHub, APID uses a GitHub App. Set the public console address and the GitHub organization that will own the App (leave the organization empty for a personal account), then install the App on the repositories APID should see.
