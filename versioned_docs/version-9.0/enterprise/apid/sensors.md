# Sensors

Choose where APID learns about your traffic from.

## Overview

Sensors discover the APIs that are actually used. Each request is attributed to an endpoint by its host. APID has two sensors: the **Log sensor** for access logs and the **Traffic sensor** for mirrored network traffic. For HTTPS traffic the Traffic sensor cannot decrypt, use an [Agent](./endpoints/agent.md).

![Log sensor and Traffic sensor controls in the demo](/img/apid/v9/demo/sensors.png)

## How to Use

1. Go to **Stack > APID > Sensors**.
2. Configure the Log sensor, the Traffic sensor or both.
3. Click **Save**.

## Log Sensor

Learns from access logs. APID listens on UDP addresses to which a WAF or web server sends its logs. Because logs are written after TLS is terminated, the Log sensor sees HTTPS requests in full.

Click **Add log sensor** to add a listener.

### Source Type

The product that produces the logs.

```
Accepted values: WAF, Nginx, Apache, Tomcat, IIS, Other
Default: WAF
```

### Log Template

For source type **Other**: the template that describes the log format. Create templates in **Resources > Log templates**.

```
Accepted values: Log template
Default: Blank
```

### Listeners

UDP address and port to listen on. Configure the log source to send its logs to this address.

```
Accepted values: IP address:Port, for example 0.0.0.0:9000
Default: Blank
```

## Traffic Sensor

Captures traffic mirrored to the appliance, for example from a SPAN port. It never sits in the traffic path.

### Listeners

TCP ports to capture. Type a port and press Enter.

```
Accepted values: TCP ports, for example 80 and 443
Default: Blank
```

:::note
The Traffic sensor decrypts HTTPS only with the server's certificate and only for TLS 1.2 with RSA key exchange. TLS 1.3 and TLS 1.2 with ECDHE are seen as encrypted hosts in [Shadow Services](./shadow_services.md) unless an Agent is installed.
:::
