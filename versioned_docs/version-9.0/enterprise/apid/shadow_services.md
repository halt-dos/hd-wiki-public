# Shadow Services

Hosts that serve traffic but belong to no collection.

## Overview

Shadow Services lists the hosts that the sensors have seen serving traffic but that belong to no collection: services with no formal owner or oversight. Map a host to bring its APIs under discovery.

For each host the table shows:

| Column | Description |
| --- | --- |
| Host | The host name requested |
| Protocol | HTTP or HTTPS, the TLS version, and the HTTP versions offered |
| Hits | Number of requests |
| Clients | Client IP addresses |
| Servers | Server IP addresses and ports |
| Last Seen | When the host was last seen |

![Shadow Services columns and protocol filter in the demo, with host records omitted](/img/apid/v9/demo/shadow-services.png)

## How to Use

1. Go to **Stack > APID > Shadow Services**.
2. Use the **Protocol** filter to show All, HTTPS or HTTP hosts.
3. Click **Add endpoint** on a row to create an endpoint for the host, then bind a collection to it.
4. Click **Refresh** to reload the list.

:::note
For TLS 1.3, the protocol the server selected is not visible because TLS 1.3 encrypts the server's reply. The table shows the protocols the client offered instead.
:::
