---
pagination_prev: null
---

# Global Server Load Balancer

Global Server Load Balancing (**GSLB**) App in Haltdos Platform

---

For companies to deliver the best possible experience to users, they need to ensure always-on connectivity and reliable performance for business applications whenever and wherever they’re accessed. GSLB is a method of distributing traffic amongst servers potentially dispersed across multiple geographies. The servers can be located either on-premise in a company’s own data center, or hosted in a cloud (public cloud or private cloud).  

Most companies deploy server resources at multiple locations, primarily for enabling disaster recovery. “Active‑passive” is the most common scheme used. The active location is used to serve the data, which is duplicated on “passive” or “recovery” sites. If the active site fails, the standby locations come into play. The active‑passive scheme removes the requirement to synchronize data across sites in real-time. Instead, a simpler batch method using less expensive out‑of‑band connections can be used to distribute active site changes to the passive sites. In the above scenario, the role of the global server load balancer would be to simply detect the failure at the active site and divert requests to the passive sites automatically. This could be seen as automation of a manual process of changing the IP address in the DNS configuration for an FQDN. However, the real benefits of GSLB come into play when companies maintain multiple active sites serving the same content, so synchronizing the sites in real-time becomes important.  

**Haltdos GSLB** is a method of distributing traffic amongst servers located in multiple geographies around the world. The servers can be located either on-premises in a company’s own data centers, or hosted in a cloud.

### Benefits

**Reliability and Availability**  
GSLB can be used to improve website reliability and availability in the face of server or network failures. If a power outage hits California, the GSLB will redirect client requests to other servers hosted in multiple sites that are spread apart geographically.  

**Enhanced Performance**  
Delivering content from the nearest server to the requesting user minimizes network latency and the probability of encountering network problems.  

**Security & Compliance**  
For many highly regulated industries like defense, telecommunications, healthcare, etc. GSLB enables network architects to service a global user base in a manner that complies with government regulations. For example, a GSLB can be configured to forward requests to data centers in the US only if they come from US users and not from any other country.  

**Localized Content**  
GSLB can forward requests to local servers that host content customized for relevance in the user’s country and written in the national language.  

**Server Maintenance**  
Data Migrations and Server upgrades can be done seamlessly without disruption since the client requests can simply be redirected to servers elsewhere.

---

## GSLB in the Console

Open a Stack and go to **Apps** > **GSLB**. The GSLB App has the following menu:

![GSLB menu](/img/gslb/v9/rules-menu.png)

| Menu | What it is used for |
| ---- | ------------------- |
| [Settings](gslb/settings.md) | Listening addresses, ports, upstream resolvers, certificate, caching, DNS64 |
| [Sites](gslb/sites.md) | Locations or servers and their health checks |
| [Geo Filtering](gslb/geo_filtering.md) | Block or allow queries by IP prefix, IP feed or country |
| [DNS Firewall](gslb/firewall.md) | Safe search, category blocking, domain feeds and size limits |
| [Zones](gslb/zones/zones.md) | Authoritative zones and their records |
| [Rules](gslb/rules/rules.md) | Policy Rules, Limit Rules and Script Rules |
| [Incidents](gslb/incidents.md) | Dropped queries and site health changes |

The Stack level pages [Overview](gslb/overview.md), [Analytics and Events](gslb/analytics.md) and [Resources](gslb/resources.md) are also used with GSLB.

## Getting Started

1. In [Settings](gslb/settings.md), add the **Listening IP Addresses** and ports, then click **Save Changes**.
2. In [Sites](gslb/sites.md), add a site for each location that serves your application and configure its health check.
3. In [Zones](gslb/zones/zones.md), add the zone you are authoritative for.
4. In [Records](gslb/zones/records.md), add records, map values to sites and select the **LB Algorithm**.
5. Query the listening address to verify the answer, for example `dig @<listening-ip> www.example.com`.
