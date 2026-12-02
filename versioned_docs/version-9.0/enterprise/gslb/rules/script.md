---
sidebar_position: 3
---

# Script Rules

---

## Overview

Script Rules apply custom logic, written in the built-in Lua editor, during the request or response phase.

![Script Rule](/img/gslb/v9/script-add.png)

### How to Use:
1. Go to **Stack** > **Apps** > **GSLB** > **Rules** > **Script Rules**.
2. Click **Add Script Rule**.
3. Configure the rule and write the script.
4. Click **Save Changes**.

:::caution
Test a script rule in a non-production environment first.
:::

### Description:

#### **Rule Name**

```
    Accepted values: String (required)

    Default: Blank
```

#### **Rule Message**

```
    Accepted values: String

    Default: Blank
```

#### **Rule Priority**

Priority of the rule.

```
    Accepted values: Integer from 0 to 2147483647

    Default: 0
```

#### **Rule Phase**

When the script runs.

```
    Accepted values: REQUEST / RESPONSE

    Default: REQUEST
```

`REQUEST` runs when the query arrives; `RESPONSE` runs before the answer is sent.

#### **Action Script**

Script to execute.

```
    Accepted values: Lua script

    Default: Blank
```
