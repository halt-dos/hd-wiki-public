# WAF Integration

Turn APID findings into WAF rules.

## Overview

A WAF integration lets APID suggest a rule for each DAST finding and create it on the WAF. With a Haltdos WAF, APID can create the rule itself; with an external WAF, it suggests the rule only. The WAF can also pull the IP addresses of recent attackers that APID has seen, as a threat intelligence feed.

The list shows every integration with its WAF, status and whether it can create rules or only suggest them.

![WAF Integration page and Add integration control in the demo](/img/apid/v9/demo/waf-integration.png)

## How to Use

1. Go to **Stack > APID > Integration > WAF Integration**.
2. Click **Add integration**.
3. Configure your settings.
4. Click **Save integration**.

## Description

### Name

Shown in the list.

```
Accepted values: String
Default: Blank
```

### WAF

Which firewall receives the rules. Only a Haltdos console can create the suggested rule.

```
Accepted values: Haltdos WAF, External WAF
Default: Haltdos WAF
```

### WAF Console Address

Where APID reaches the firewall.

```
Accepted values: URL starting with https://, for example https://waf.example.com:9000
Default: Blank
```

### WAF Stack ID

The stack on the WAF console the rule is created in.

```
Accepted values: Stack ID
Default: Blank
```

### API Token

Token APID uses to create rules on the WAF.

```
Accepted values: String
Default: Blank
```

### Attacker IP Feed

The address from which the WAF pulls recent APID attacker IPs. On the WAF, add a threat intel source of type **API** with resource type **IP_FEED** pointing at this address, then attach the feed where it should block.

```
Accepted values: Shown by the console
```

### Enabled

Pause the integration without deleting it.

```
Accepted values: Enabled, Disabled
Default: Enabled
```
