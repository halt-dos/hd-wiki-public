# Agent

See an endpoint's HTTPS traffic from the servers that host it.

## Overview

A passive sensor cannot decrypt traffic that uses forward secrecy, which covers TLS 1.3 and TLS 1.2 with ECDHE key exchange. An agent installed on each server that hosts the endpoint sees this traffic on the server itself and reports it to APID, so these APIs appear in the inventory like any other.

The agent does not proxy or change traffic. It records a sample of requests within the CPU and memory limits you set.

![DVWA Agent page with Add agent and Agent Endpoint controls](/img/apid/v9/demo/endpoint-agent.png)

## How to Use

1. Go to **Stack > APID > Endpoints** and select an endpoint.
2. Open the **Agent** tab.
3. Check the **Agent Endpoint** address: where agents on your servers connect to APID, as `host:port` (port 28443). It is shared by every endpoint.
4. Click **Add agent**, enter a **Name** for the server and its HTTPS **Ports**, and save.
5. Copy the install command and run it on the server.
6. Repeat for each server that hosts the endpoint.

The table shows each agent's server, status, ports, version and whether an update is available. Click **Approve all updates** to update the agents.

## Description

### Name

A name for the server, for example `web-1` or `10.0.0.10`.

```
Accepted values: String
Default: Blank
```

### Ports

HTTPS ports the server listens on. Other traffic is skipped.

```
Accepted values: Ports, separated by commas, for example 443, 8443
Default: Blank
```

### CPU, Memory, Sampling and Capture size

Limits for the agent, set from **Edit** on its row. Empty fields use the defaults shown in the form.

| Setting | Description |
| --- | --- |
| CPU | Most CPU the agent can use, in cores |
| Memory | Most RAM the agent can use, in MB |
| Sampling | Percent of requests recorded |
| Capture size | Most of each request or response kept, in KB |
