---
sidebar_position: 4
---

# DHCP Settings

Configure the DHCP server for a network.

---

The **DHCP Settings** page allows administrators to enable and configure a DHCP server for the selected network. The DHCP server is deployed on a specified Haltdos instance and interface, serving IP addresses from the configured pool to devices in the network.

The DHCP server also supports **DHCP relay**, so clients on remote subnets can be served through relay agents. It is protected against **DHCP storm attacks**, where a flood of DHCP requests tries to exhaust the address pool or overload the server.

### How to Use:

![DHCP Settings](/img/ipam/dhcp_settings.png)

1. Go to **Stack** > **IPAM** > **Networks** > select a network > **DHCP Settings**.
2. Toggle **Enable DHCP** to activate the DHCP server.
3. Fill in the DHCP parameters.
4. Click **Save Changes**.

### Description:

##### **Enable DHCP**

Enables the DHCP server for automatic IP address assignment to devices in this network.

```
Accepted values: Enabled / Disabled

Default: Disabled
```

##### **Local Link**

The IP protocol version for the DHCP server.

```
Accepted values: IPv4 / IPv6

Default: IPv4
```

##### **Instance**

The Haltdos instance on which the DHCP server will be deployed.

```
Accepted values: Select from available instances

Default: Blank
```

##### **Network Interface**

The network interface on the selected instance through which DHCP requests will be served.

```
Accepted values: Select from available interfaces

Default: Blank
```

##### **Subnet Network**

The subnet associated with the selected interface. This subnet is used to anchor the DHCP scope.

```
Accepted values: Select from available subnets

Default: Blank
```

##### **Nameserver**

Comma-separated list of DNS server addresses pushed to DHCP clients.

```
Accepted values: Comma-separated IP addresses

Example: 8.8.8.8, 8.8.4.4
```

##### **Network Mask**

The subnet mask in dotted decimal notation sent to DHCP clients.

```
Accepted values: Dotted decimal notation

Example: 255.255.255.0
```

##### **Default Gateway**

The default gateway IP address provided to DHCP clients.

```
Accepted values: IPv4 address

Example: 172.16.0.1
```

##### **Allowed IP Range**

The range of IP addresses available for dynamic allocation to clients. Specified as a start and end address separated by a hyphen.

```
Accepted values: IP range in format start-end

Example: 172.16.0.10-172.16.0.100
```

Addresses from this range are handed out using any of the three DHCP allocation mechanisms:

- **Automatic** — The client is given a permanent IP address from the range.
- **Dynamic** — The client leases an IP address for a limited time. The address returns to the range when the lease expires or the client releases it.
- **Manual** — The administrator binds a fixed IP address to a client's MAC address. See [MAC Binding](./mac_binding.md).

### Custom Options:

Besides the standard options above, the DHCP server supports custom options. Define the option in `option-def`, then assign its value in `option-data`.

Option codes **224–254** are reserved for site-specific use per [RFC 3942](https://www.rfc-editor.org/rfc/rfc3942).

