# Access Logs

Individual requests from your servers' access logs.

## Overview

Access Logs shows each request that APID parsed from the access logs of your web servers and WAF, received through the [Log sensor](./sensors.md#log-sensor). Use it to see exactly what was requested, by whom, and what the response was.

The demo shows log collection under **Sensors**.

![Demo log sensor configuration for the log data used by Access Logs](/img/apid/v9/demo/sensors.png)

## How to Use

1. Go to **Stack > APID > Access Logs**.
2. Select an **Endpoint** and the time range.
3. Select the log source: All, Haltdos WAF, Nginx, Apache, IIS or Tomcat.
4. To find a request, search by URI, source IP or host.

For every request the table shows the timestamp, method, URI, status, host, source IP, origin and user agent.
