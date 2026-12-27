@dishantlangayan/sc-plugin-broker
=================

Commands to interact with Solace Event Broker.

[![oclif](https://img.shields.io/badge/cli-oclif-brightgreen.svg)](https://oclif.io)
[![Version](https://img.shields.io/npm/v/@dishantlangayan/sc-plugin-broker.svg)](https://npmjs.org/package/@dishantlangayan/sc-plugin-broker)
[![Downloads/week](https://img.shields.io/npm/dw/@dishantlangayan/sc-plugin-broker.svg)](https://npmjs.org/package/@dishantlangayan/sc-plugin-broker)

> [!NOTE]
> This plugin is packaged with the [Solace Cloud CLI](https://github.com/SolaceLabs/solace-cloud-cli) but can be use independently when working with self-managed Software Event Brokers.

<!-- toc -->
* [Usage](#usage)
* [Resources](#resources)
* [Testing](#testing)
* [Contributing](#contributing)
* [Authors](#authors)
* [License](#license)
* [Commands](#commands)
<!-- tocstop -->
# Usage
<!-- usage -->
```sh-session
$ npm install -g @dishantlangayan/sc-plugin-broker
$ sc COMMAND
running command...
$ sc (--version)
@dishantlangayan/sc-plugin-broker/0.14.0 linux-x64 node-v26.15.0
$ sc --help [COMMAND]
USAGE
  $ sc COMMAND
...
```
<!-- usagestop -->
# Resources
<!-- resources -->
This is not an officially supported Solace product.

For more information try these resources:
- [Solace Cloud CLI Docs](https://dishantlangayan.github.io/sc-cli/)
- Ask the [Solace Community](https://solace.community)
- The Solace Developer Portal website at: https://solace.dev

<!-- resourcesstop -->
# Testing
<!-- testing -->
```bash
## Run all tests
npm test

## Run specific test file
npm test -- test/commands/broker/queue/create.test.ts
```

## Writing Tests

We use test helpers to eliminate duplication and standardize testing patterns. See the [Test Helpers Guide](test/helpers/README.md) for detailed documentation.
<!-- testingstop -->
# Contributing
<!-- contributing -->
Contributions are encouraged! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct, and the process for submitting pull requests to us.

<!-- contributingstop -->
# Authors
<!-- authors -->
See the list of [contributors](https://github.com/dishantlangayan/sc-plugin-broker/graphs/contributors) who participated in this project.

<!-- authorsstop -->
# License
<!-- license -->
See the [LICENSE](LICENSE.txt) file for details.

<!-- licensestop -->
# Commands
<!-- commands -->
* [`sc broker acl-profile client-connect-exceptions create`](#sc-broker-acl-profile-client-connect-exceptions-create)
* [`sc broker acl-profile client-connect-exceptions delete`](#sc-broker-acl-profile-client-connect-exceptions-delete)
* [`sc broker acl-profile client-connect-exceptions list`](#sc-broker-acl-profile-client-connect-exceptions-list)
* [`sc broker acl-profile create`](#sc-broker-acl-profile-create)
* [`sc broker acl-profile delete`](#sc-broker-acl-profile-delete)
* [`sc broker acl-profile display`](#sc-broker-acl-profile-display)
* [`sc broker acl-profile list`](#sc-broker-acl-profile-list)
* [`sc broker acl-profile publish-topic-exceptions create`](#sc-broker-acl-profile-publish-topic-exceptions-create)
* [`sc broker acl-profile publish-topic-exceptions delete`](#sc-broker-acl-profile-publish-topic-exceptions-delete)
* [`sc broker acl-profile publish-topic-exceptions list`](#sc-broker-acl-profile-publish-topic-exceptions-list)
* [`sc broker acl-profile subscribe-share-name-exceptions create`](#sc-broker-acl-profile-subscribe-share-name-exceptions-create)
* [`sc broker acl-profile subscribe-share-name-exceptions delete`](#sc-broker-acl-profile-subscribe-share-name-exceptions-delete)
* [`sc broker acl-profile subscribe-share-name-exceptions list`](#sc-broker-acl-profile-subscribe-share-name-exceptions-list)
* [`sc broker acl-profile subscribe-topic-exceptions create`](#sc-broker-acl-profile-subscribe-topic-exceptions-create)
* [`sc broker acl-profile subscribe-topic-exceptions delete`](#sc-broker-acl-profile-subscribe-topic-exceptions-delete)
* [`sc broker acl-profile subscribe-topic-exceptions list`](#sc-broker-acl-profile-subscribe-topic-exceptions-list)
* [`sc broker acl-profile update`](#sc-broker-acl-profile-update)
* [`sc broker client-profile create`](#sc-broker-client-profile-create)
* [`sc broker client-profile delete`](#sc-broker-client-profile-delete)
* [`sc broker client-profile display`](#sc-broker-client-profile-display)
* [`sc broker client-profile list`](#sc-broker-client-profile-list)
* [`sc broker client-profile update`](#sc-broker-client-profile-update)
* [`sc broker client-username create`](#sc-broker-client-username-create)
* [`sc broker client-username delete`](#sc-broker-client-username-delete)
* [`sc broker client-username display`](#sc-broker-client-username-display)
* [`sc broker client-username list`](#sc-broker-client-username-list)
* [`sc broker client-username update`](#sc-broker-client-username-update)
* [`sc broker login basic`](#sc-broker-login-basic)
* [`sc broker login cloud`](#sc-broker-login-cloud)
* [`sc broker login list`](#sc-broker-login-list)
* [`sc broker logout`](#sc-broker-logout)
* [`sc broker msg-vpn create`](#sc-broker-msg-vpn-create)
* [`sc broker msg-vpn delete`](#sc-broker-msg-vpn-delete)
* [`sc broker msg-vpn display`](#sc-broker-msg-vpn-display)
* [`sc broker msg-vpn list`](#sc-broker-msg-vpn-list)
* [`sc broker msg-vpn update`](#sc-broker-msg-vpn-update)
* [`sc broker queue-template create`](#sc-broker-queue-template-create)
* [`sc broker queue-template delete`](#sc-broker-queue-template-delete)
* [`sc broker queue-template display`](#sc-broker-queue-template-display)
* [`sc broker queue-template list`](#sc-broker-queue-template-list)
* [`sc broker queue-template update`](#sc-broker-queue-template-update)
* [`sc broker queue create`](#sc-broker-queue-create)
* [`sc broker queue delete`](#sc-broker-queue-delete)
* [`sc broker queue display`](#sc-broker-queue-display)
* [`sc broker queue list`](#sc-broker-queue-list)
* [`sc broker queue subscriptions create`](#sc-broker-queue-subscriptions-create)
* [`sc broker queue subscriptions delete`](#sc-broker-queue-subscriptions-delete)
* [`sc broker queue update`](#sc-broker-queue-update)

## `sc broker acl-profile client-connect-exceptions create`

Create a client connect exception for an ACL Profile on a Solace Event Broker.

```
USAGE
  $ sc broker acl-profile client-connect-exceptions create -a <value> -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value>
    | -b <value>] [-v <value>]

FLAGS
  -a, --address=<value>       (required) The IP address/netmask of the client connect exception in CIDR form (e.g.,
                              192.168.1.0/24).
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the ACL Profile.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Create a client connect exception for an ACL Profile on a Solace Event Broker.

  Adds an exception to the ACL Profile that allows or disallows clients connecting from specific IP addresses. The
  exception is expressed as an IP address/netmask in CIDR form.

EXAMPLES
  $ sc broker acl-profile client-connect-exceptions create --name=myProfile --address=192.168.1.0/24
```

_See code: [src/commands/broker/acl-profile/client-connect-exceptions/create.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/acl-profile/client-connect-exceptions/create.ts)_

## `sc broker acl-profile client-connect-exceptions delete`

Delete a client connect exception from an ACL Profile on a Solace Event Broker.

```
USAGE
  $ sc broker acl-profile client-connect-exceptions delete -a <value> -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value>
    | -b <value>] [-v <value>] [--no-prompt]

FLAGS
  -a, --address=<value>       (required) The IP address/netmask of the client connect exception to delete in CIDR form.
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the ACL Profile.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.
      --no-prompt             Skip confirmation prompt and proceed with deletion.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Delete a client connect exception from an ACL Profile on a Solace Event Broker.

  Removes the specified client connect exception from the ACL Profile. This is a destructive operation.

  By default, a confirmation prompt is shown before deletion. Use --no-prompt to skip confirmation.

EXAMPLES
  $ sc broker acl-profile client-connect-exceptions delete --name=myProfile --address=192.168.1.0/24

  $ sc broker acl-profile client-connect-exceptions delete --name=myProfile --address=10.0.0.0/8 --no-prompt
```

_See code: [src/commands/broker/acl-profile/client-connect-exceptions/delete.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/acl-profile/client-connect-exceptions/delete.ts)_

## `sc broker acl-profile client-connect-exceptions list`

List client connect exceptions for an ACL Profile from a Solace Event Broker.

```
USAGE
  $ sc broker acl-profile client-connect-exceptions list -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the ACL Profile.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  List client connect exceptions for an ACL Profile from a Solace Event Broker.

  Retrieves and displays all client connect exceptions configured for the specified ACL Profile using the SEMP Monitor
  API.

EXAMPLES
  $ sc broker acl-profile client-connect-exceptions list --name=myProfile
```

_See code: [src/commands/broker/acl-profile/client-connect-exceptions/list.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/acl-profile/client-connect-exceptions/list.ts)_

## `sc broker acl-profile create`

Create an ACL Profile on a Solace Event Broker.

```
USAGE
  $ sc broker acl-profile create -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>] [--client-connect-default-action allow|disallow] [--publish-topic-default-action
    allow|disallow] [--subscribe-share-name-default-action allow|disallow] [--subscribe-topic-default-action
    allow|disallow]

FLAGS
  -b, --broker-name=<value>                           Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>                                  (required) The name of the ACL Profile to create.
  -v, --msg-vpn-name=<value>                          The name of the Message VPN.
      --broker-id=<value>                             Stored broker identifier. If not provided, uses the default
                                                      broker.
      --client-connect-default-action=<option>        The default action to take when a client using the ACL Profile
                                                      connects.
                                                      <options: allow|disallow>
      --publish-topic-default-action=<option>         The default action to take when a client using the ACL Profile
                                                      publishes to a topic.
                                                      <options: allow|disallow>
      --subscribe-share-name-default-action=<option>  The default action to take when a client using the ACL Profile
                                                      subscribes to a share-name subscription.
                                                      <options: allow|disallow>
      --subscribe-topic-default-action=<option>       The default action to take when a client using the ACL Profile
                                                      subscribes to a topic.
                                                      <options: allow|disallow>

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Create an ACL Profile on a Solace Event Broker.

  Access control list (ACL) profiles control which clients can connect to a message Message VPN and which topics
  connected clients are allowed to publish and subscribe to.

  Each of these access controls require a defined default action (allow or disallow connection, allow or disallow
  publishing to topics, allow or disallow subscribing to topics, and allow or disallow subscribing to share names).

  Default action is disallow for each.

EXAMPLES
  $ sc broker acl-profile create --name=myProfile

  $ sc broker acl-profile create --name=myProfile --client-connect-default-action=allow --publish-topic-default-action=disallow --subscribe-topic-default-action=allow
```

_See code: [src/commands/broker/acl-profile/create.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/acl-profile/create.ts)_

## `sc broker acl-profile delete`

Delete an ACL Profile from a Solace Event Broker.

```
USAGE
  $ sc broker acl-profile delete -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>] [--no-prompt]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the ACL Profile to delete.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.
      --no-prompt             Skip confirmation prompt and proceed with deletion.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Delete an ACL Profile from a Solace Event Broker.

  This is a destructive operation that removes the ACL Profile. Any clients or client usernames using this profile
  should be updated to use a different profile before deletion.

  By default, a confirmation prompt is shown before deletion. Use --no-prompt to skip confirmation.

EXAMPLES
  $ sc broker acl-profile delete --name=myProfile

  $ sc broker acl-profile delete --name=myProfile --no-prompt
```

_See code: [src/commands/broker/acl-profile/delete.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/acl-profile/delete.ts)_

## `sc broker acl-profile display`

Display ACL Profile information from a Solace Event Broker.

```
USAGE
  $ sc broker acl-profile display -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the ACL Profile to display.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Display ACL Profile information from a Solace Event Broker.

  Retrieves and displays detailed information about an ACL Profile using the SEMP Monitor API, including configuration
  and default actions.

EXAMPLES
  $ sc broker acl-profile display --name=myProfile
```

_See code: [src/commands/broker/acl-profile/display.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/acl-profile/display.ts)_

## `sc broker acl-profile list`

List ACL Profiles from a Solace Event Broker.

```
USAGE
  $ sc broker acl-profile list [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b <value>] [-v
    <value>] [-a] [-c <value>] [-n <value>] [-s <value>]

FLAGS
  -a, --all                   Display all ACL profiles (auto-pagination).
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -c, --count=<value>         [default: 10] Number of ACL profiles to display per page.
  -n, --name=<value>          Filter ACL profiles by name. Supports * wildcard.
  -s, --select=<value>        Comma-separated list of attributes to display (max 10).
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  List ACL Profiles from a Solace Event Broker.

  Retrieves and displays ACL Profiles from the specified Message VPN using the SEMP Monitor API.
  Supports filtering by name (with wildcards), custom attribute selection, and pagination.

EXAMPLES
  $ sc broker acl-profile list

  $ sc broker acl-profile list --count=20

  $ sc broker acl-profile list --name="client*"

  $ sc broker acl-profile list --select=aclProfileName,clientConnectDefaultAction,publishTopicDefaultAction

  $ sc broker acl-profile list --all
```

_See code: [src/commands/broker/acl-profile/list.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/acl-profile/list.ts)_

## `sc broker acl-profile publish-topic-exceptions create`

Create a publish topic exception for an ACL Profile on a Solace Event Broker.

```
USAGE
  $ sc broker acl-profile publish-topic-exceptions create -n <value> -x smf|mqtt -t <value> [--json] [--log-level debug|warn|error|info|trace]
    [--broker-id <value> | -b <value>] [-v <value>]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the ACL Profile.
  -t, --topic=<value>         (required) The topic for the exception. May include wildcards.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
  -x, --syntax=<option>       (required) The syntax of the topic.
                              <options: smf|mqtt>
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Create a publish topic exception for an ACL Profile on a Solace Event Broker.

  Adds an exception to the ACL Profile for clients publishing to specific topics. The exception is expressed as a topic
  with optional wildcards and must specify the syntax type (smf or mqtt).

EXAMPLES
  $ sc broker acl-profile publish-topic-exceptions create --name=myProfile --topic="orders/*/created" --syntax=smf

  $ sc broker acl-profile publish-topic-exceptions create --name=myProfile --topic="devices/+/telemetry" --syntax=mqtt
```

_See code: [src/commands/broker/acl-profile/publish-topic-exceptions/create.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/acl-profile/publish-topic-exceptions/create.ts)_

## `sc broker acl-profile publish-topic-exceptions delete`

Delete a publish topic exception from an ACL Profile on a Solace Event Broker.

```
USAGE
  $ sc broker acl-profile publish-topic-exceptions delete -n <value> -x smf|mqtt -t <value> [--json] [--log-level debug|warn|error|info|trace]
    [--broker-id <value> | -b <value>] [-v <value>] [--no-prompt]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the ACL Profile.
  -t, --topic=<value>         (required) The topic of the exception to delete.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
  -x, --syntax=<option>       (required) The syntax of the topic.
                              <options: smf|mqtt>
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.
      --no-prompt             Skip confirmation prompt and proceed with deletion.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Delete a publish topic exception from an ACL Profile on a Solace Event Broker.

  Removes the specified publish topic exception from the ACL Profile. This is a destructive operation.

  By default, a confirmation prompt is shown before deletion. Use --no-prompt to skip confirmation.

EXAMPLES
  $ sc broker acl-profile publish-topic-exceptions delete --name=myProfile --topic="orders/*/created" --syntax=smf

  $ sc broker acl-profile publish-topic-exceptions delete --name=myProfile --topic="devices/+/telemetry" --syntax=mqtt --no-prompt
```

_See code: [src/commands/broker/acl-profile/publish-topic-exceptions/delete.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/acl-profile/publish-topic-exceptions/delete.ts)_

## `sc broker acl-profile publish-topic-exceptions list`

List publish topic exceptions for an ACL Profile from a Solace Event Broker.

```
USAGE
  $ sc broker acl-profile publish-topic-exceptions list -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the ACL Profile.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  List publish topic exceptions for an ACL Profile from a Solace Event Broker.

  Retrieves and displays all publish topic exceptions configured for the specified ACL Profile using the SEMP Monitor
  API.

EXAMPLES
  $ sc broker acl-profile publish-topic-exceptions list --name=myProfile
```

_See code: [src/commands/broker/acl-profile/publish-topic-exceptions/list.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/acl-profile/publish-topic-exceptions/list.ts)_

## `sc broker acl-profile subscribe-share-name-exceptions create`

Create a subscribe share name exception for an ACL Profile on a Solace Event Broker.

```
USAGE
  $ sc broker acl-profile subscribe-share-name-exceptions create -n <value> -x smf|mqtt -t <value> [--json] [--log-level debug|warn|error|info|trace]
    [--broker-id <value> | -b <value>] [-v <value>]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the ACL Profile.
  -t, --topic=<value>         (required) The share name for the exception. May include wildcards.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
  -x, --syntax=<option>       (required) The syntax of the share name.
                              <options: smf|mqtt>
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Create a subscribe share name exception for an ACL Profile on a Solace Event Broker.

  Adds an exception to the ACL Profile for clients subscribing to specific shared subscriptions. The exception is
  expressed as a share name with optional wildcards and must specify the syntax type (smf or mqtt).

EXAMPLES
  $ sc broker acl-profile subscribe-share-name-exceptions create --name=myProfile --topic="orders/*" --syntax=smf

  $ sc broker acl-profile subscribe-share-name-exceptions create --name=myProfile --topic="devices/+" --syntax=mqtt
```

_See code: [src/commands/broker/acl-profile/subscribe-share-name-exceptions/create.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/acl-profile/subscribe-share-name-exceptions/create.ts)_

## `sc broker acl-profile subscribe-share-name-exceptions delete`

Delete a subscribe share name exception from an ACL Profile on a Solace Event Broker.

```
USAGE
  $ sc broker acl-profile subscribe-share-name-exceptions delete -n <value> -x smf|mqtt -t <value> [--json] [--log-level debug|warn|error|info|trace]
    [--broker-id <value> | -b <value>] [-v <value>] [--no-prompt]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the ACL Profile.
  -t, --topic=<value>         (required) The share name of the exception to delete.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
  -x, --syntax=<option>       (required) The syntax of the share name.
                              <options: smf|mqtt>
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.
      --no-prompt             Skip confirmation prompt and proceed with deletion.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Delete a subscribe share name exception from an ACL Profile on a Solace Event Broker.

  Removes the specified subscribe share name exception from the ACL Profile. This is a destructive operation.

  By default, a confirmation prompt is shown before deletion. Use --no-prompt to skip confirmation.

EXAMPLES
  $ sc broker acl-profile subscribe-share-name-exceptions delete --name=myProfile --topic="orders/*" --syntax=smf

  $ sc broker acl-profile subscribe-share-name-exceptions delete --name=myProfile --topic="devices/+" --syntax=mqtt --no-prompt
```

_See code: [src/commands/broker/acl-profile/subscribe-share-name-exceptions/delete.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/acl-profile/subscribe-share-name-exceptions/delete.ts)_

## `sc broker acl-profile subscribe-share-name-exceptions list`

List subscribe share name exceptions for an ACL Profile from a Solace Event Broker.

```
USAGE
  $ sc broker acl-profile subscribe-share-name-exceptions list -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the ACL Profile.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  List subscribe share name exceptions for an ACL Profile from a Solace Event Broker.

  Retrieves and displays all subscribe share name exceptions configured for the specified ACL Profile using the SEMP
  Monitor API.

EXAMPLES
  $ sc broker acl-profile subscribe-share-name-exceptions list --name=myProfile
```

_See code: [src/commands/broker/acl-profile/subscribe-share-name-exceptions/list.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/acl-profile/subscribe-share-name-exceptions/list.ts)_

## `sc broker acl-profile subscribe-topic-exceptions create`

Create a subscribe topic exception for an ACL Profile on a Solace Event Broker.

```
USAGE
  $ sc broker acl-profile subscribe-topic-exceptions create -n <value> -x smf|mqtt -t <value> [--json] [--log-level debug|warn|error|info|trace]
    [--broker-id <value> | -b <value>] [-v <value>]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the ACL Profile.
  -t, --topic=<value>         (required) The topic for the exception. May include wildcards.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
  -x, --syntax=<option>       (required) The syntax of the topic.
                              <options: smf|mqtt>
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Create a subscribe topic exception for an ACL Profile on a Solace Event Broker.

  Adds an exception to the ACL Profile for clients subscribing to specific topics. The exception is expressed as a topic
  with optional wildcards and must specify the syntax type (smf or mqtt). The creation is synchronized to HA mates and
  replication sites via config-sync.

EXAMPLES
  $ sc broker acl-profile subscribe-topic-exceptions create --name=myProfile --topic="orders/*/created" --syntax=smf

  $ sc broker acl-profile subscribe-topic-exceptions create --name=myProfile --topic="devices/+/telemetry" --syntax=mqtt
```

_See code: [src/commands/broker/acl-profile/subscribe-topic-exceptions/create.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/acl-profile/subscribe-topic-exceptions/create.ts)_

## `sc broker acl-profile subscribe-topic-exceptions delete`

Delete a subscribe topic exception from an ACL Profile on a Solace Event Broker.

```
USAGE
  $ sc broker acl-profile subscribe-topic-exceptions delete -n <value> -x smf|mqtt -t <value> [--json] [--log-level debug|warn|error|info|trace]
    [--broker-id <value> | -b <value>] [-v <value>] [--no-prompt]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the ACL Profile.
  -t, --topic=<value>         (required) The topic of the exception to delete.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
  -x, --syntax=<option>       (required) The syntax of the topic.
                              <options: smf|mqtt>
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.
      --no-prompt             Skip confirmation prompt and proceed with deletion.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Delete a subscribe topic exception from an ACL Profile on a Solace Event Broker.

  Removes the specified subscribe topic exception from the ACL Profile. This is a destructive operation. The deletion is
  synchronized to HA mates and replication sites via config-sync.

  By default, a confirmation prompt is shown before deletion. Use --no-prompt to skip confirmation.

EXAMPLES
  $ sc broker acl-profile subscribe-topic-exceptions delete --name=myProfile --topic="orders/*/created" --syntax=smf

  $ sc broker acl-profile subscribe-topic-exceptions delete --name=myProfile --topic="devices/+/telemetry" --syntax=mqtt --no-prompt
```

_See code: [src/commands/broker/acl-profile/subscribe-topic-exceptions/delete.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/acl-profile/subscribe-topic-exceptions/delete.ts)_

## `sc broker acl-profile subscribe-topic-exceptions list`

List subscribe topic exceptions for an ACL Profile from a Solace Event Broker.

```
USAGE
  $ sc broker acl-profile subscribe-topic-exceptions list -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the ACL Profile.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  List subscribe topic exceptions for an ACL Profile from a Solace Event Broker.

  Retrieves and displays all subscribe topic exceptions configured for the specified ACL Profile using the SEMP Monitor
  API.

EXAMPLES
  $ sc broker acl-profile subscribe-topic-exceptions list --name=myProfile
```

_See code: [src/commands/broker/acl-profile/subscribe-topic-exceptions/list.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/acl-profile/subscribe-topic-exceptions/list.ts)_

## `sc broker acl-profile update`

Update an ACL Profile on a Solace Event Broker.

```
USAGE
  $ sc broker acl-profile update -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>] [--client-connect-default-action allow|disallow] [--publish-topic-default-action
    allow|disallow] [--subscribe-share-name-default-action allow|disallow] [--subscribe-topic-default-action
    allow|disallow]

FLAGS
  -b, --broker-name=<value>                           Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>                                  (required) The name of the ACL Profile to update.
  -v, --msg-vpn-name=<value>                          The name of the Message VPN.
      --broker-id=<value>                             Stored broker identifier. If not provided, uses the default
                                                      broker.
      --client-connect-default-action=<option>        The default action to take when a client using the ACL Profile
                                                      connects.
                                                      <options: allow|disallow>
      --publish-topic-default-action=<option>         The default action to take when a client using the ACL Profile
                                                      publishes to a topic.
                                                      <options: allow|disallow>
      --subscribe-share-name-default-action=<option>  The default action to take when a client using the ACL Profile
                                                      subscribes to a share-name subscription.
                                                      <options: allow|disallow>
      --subscribe-topic-default-action=<option>       The default action to take when a client using the ACL Profile
                                                      subscribes to a topic.
                                                      <options: allow|disallow>

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Update an ACL Profile on a Solace Event Broker.

  Any attribute missing from the request will be left unchanged.

EXAMPLES
  $ sc broker acl-profile update --name=myProfile --client-connect-default-action=allow

  $ sc broker acl-profile update --acl-profile-name=myProfile --publish-topic-default-action=disallow
```

_See code: [src/commands/broker/acl-profile/update.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/acl-profile/update.ts)_

## `sc broker client-profile create`

Create a Client Profile on a Solace Event Broker.

```
USAGE
  $ sc broker client-profile create -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>] [--allow-bridge-connections-enabled] [--allow-guaranteed-endpoint-create-durability
    all|durable|non-durable] [--allow-guaranteed-endpoint-create-enabled] [--allow-guaranteed-msg-receive-enabled]
    [--allow-guaranteed-msg-send-enabled] [--allow-shared-subscriptions-enabled] [--allow-transacted-sessions-enabled]
    [--api-queue-management-copy-from-on-create-name <value>] [--api-queue-management-copy-from-on-create-template-name
    <value>] [--compression-enabled] [--eliding-delay <value>] [--eliding-enabled]
    [--tls-allow-downgrade-to-plain-text-enabled] [--event-client-provisioned-endpoint-spool-usage-threshold <value>]
    [--event-connection-count-per-client-username-threshold <value>] [--event-egress-flow-count-threshold <value>]
    [--event-endpoint-count-per-client-username-threshold <value>] [--event-ingress-flow-count-threshold <value>]
    [--event-service-smf-connection-count-per-client-username-threshold <value>]
    [--event-service-web-connection-count-per-client-username-threshold <value>] [--event-subscription-count-threshold
    <value>] [--event-transacted-session-count-threshold <value>] [--event-transaction-count-threshold <value>]

FLAGS
  -b, --broker-name=<value>                                             Stored broker name. If not provided, uses the
                                                                        default broker.
  -n, --name=<value>                                                    (required) The name of the client profile to
                                                                        create.
  -v, --msg-vpn-name=<value>                                            The name of the Message VPN.
      --[no-]allow-bridge-connections-enabled                           Enable or disable allowing Bridge clients using
                                                                        the Client Profile to connect.
      --allow-guaranteed-endpoint-create-durability=<option>            The types of Queues and Topic Endpoints that
                                                                        clients can create.
                                                                        <options: all|durable|non-durable>
      --[no-]allow-guaranteed-endpoint-create-enabled                   Enable or disable allowing clients to create
                                                                        topic endpoints or queues.
      --[no-]allow-guaranteed-msg-receive-enabled                       Enable or disable allowing clients to receive
                                                                        guaranteed messages.
      --[no-]allow-guaranteed-msg-send-enabled                          Enable or disable allowing clients to send
                                                                        guaranteed messages.
      --[no-]allow-shared-subscriptions-enabled                         Enable or disable allowing shared subscriptions.
      --[no-]allow-transacted-sessions-enabled                          Enable or disable allowing clients to establish
                                                                        transacted sessions.
      --api-queue-management-copy-from-on-create-name=<value>           The name of a queue to copy settings from when a
                                                                        new queue is created by a client.
      --api-queue-management-copy-from-on-create-template-name=<value>  The name of a queue template to copy settings
                                                                        from when a new queue is created by a client.
      --broker-id=<value>                                               Stored broker identifier. If not provided, uses
                                                                        the default broker.
      --[no-]compression-enabled                                        Enable or disable allowing clients to use
                                                                        compression.
      --eliding-delay=<value>                                           The amount of time to delay the delivery of
                                                                        messages to clients, in milliseconds.
      --[no-]eliding-enabled                                            Enable or disable message eliding.
      --[no-]tls-allow-downgrade-to-plain-text-enabled                  Enable or disable allowing a client to downgrade
                                                                        an encrypted connection to plain text.

EVENT THRESHOLD FLAGS
  --event-client-provisioned-endpoint-spool-usage-threshold=<value>           Thresholds for the spool usage event of
                                                                              client-provisioned endpoints, relative to
                                                                              their max spool usage. Format
                                                                              <set>%:<clear>%, e.g. 80%:60% (percent
                                                                              only).
  --event-connection-count-per-client-username-threshold=<value>              Thresholds for the connections per client
                                                                              username event, relative to the max
                                                                              connection count per client username.
                                                                              Format <set>:<clear>, e.g. 80%:60%
                                                                              (percent) or 5000:4000 (absolute value).
  --event-egress-flow-count-threshold=<value>                                 Thresholds for the transmit flows event,
                                                                              relative to the max egress flow count.
                                                                              Format <set>:<clear>, e.g. 80%:60%
                                                                              (percent) or 5000:4000 (absolute value).
  --event-endpoint-count-per-client-username-threshold=<value>                Thresholds for the endpoints per client
                                                                              username event, relative to the max
                                                                              endpoint count per client username. Format
                                                                              <set>:<clear>, e.g. 80%:60% (percent) or
                                                                              5000:4000 (absolute value).
  --event-ingress-flow-count-threshold=<value>                                Thresholds for the receive flows event,
                                                                              relative to the max ingress flow count.
                                                                              Format <set>:<clear>, e.g. 80%:60%
                                                                              (percent) or 5000:4000 (absolute value).
  --event-service-smf-connection-count-per-client-username-threshold=<value>  Thresholds for the SMF connections per
                                                                              client username event, relative to the SMF
                                                                              max connection count per client username.
                                                                              Format <set>:<clear>, e.g. 80%:60%
                                                                              (percent) or 5000:4000 (absolute value).
  --event-service-web-connection-count-per-client-username-threshold=<value>  Thresholds for the web connections per
                                                                              client username event, relative to the web
                                                                              max connection count per client username.
                                                                              Format <set>:<clear>, e.g. 80%:60%
                                                                              (percent) or 5000:4000 (absolute value).
  --event-subscription-count-threshold=<value>                                Thresholds for the subscriptions event,
                                                                              relative to the max subscription count.
                                                                              Format <set>:<clear>, e.g. 80%:60%
                                                                              (percent) or 5000:4000 (absolute value).
  --event-transacted-session-count-threshold=<value>                          Thresholds for the transacted sessions
                                                                              event, relative to the max transacted
                                                                              session count. Format <set>:<clear>, e.g.
                                                                              80%:60% (percent) or 5000:4000 (absolute
                                                                              value).
  --event-transaction-count-threshold=<value>                                 Thresholds for the transactions event,
                                                                              relative to the max transaction count.
                                                                              Format <set>:<clear>, e.g. 80%:60%
                                                                              (percent) or 5000:4000 (absolute value).

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Create a Client Profile on a Solace Event Broker.

  Any attribute missing from the request will be set to its default value. The creation of instances of this object are
  synchronized to HA mates and replication sites via config-sync.

EXAMPLES
  $ sc broker client-profile create --name=myProfile

  $ sc broker client-profile create --name=myProfile --allow-guaranteed-msg-receive-enabled --compression-enabled --eliding-enabled

  $ sc broker client-profile create --name=myProfile --no-allow-guaranteed-msg-send-enabled

  $ sc broker client-profile create --name=myProfile --event-subscription-count-threshold=5000:4000
```

_See code: [src/commands/broker/client-profile/create.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/client-profile/create.ts)_

## `sc broker client-profile delete`

Delete a Client Profile from a Solace Event Broker.

```
USAGE
  $ sc broker client-profile delete -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>] [--no-prompt]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the client profile to delete.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.
      --no-prompt             Skip confirmation prompt.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Delete a Client Profile from a Solace Event Broker.

  Deletes the specified Client Profile from the Message VPN. This action cannot be undone. A confirmation prompt will be
  displayed unless --no-prompt is specified.

EXAMPLES
  $ sc broker client-profile delete --name=myProfile

  $ sc broker client-profile delete --name=myProfile --no-prompt
```

_See code: [src/commands/broker/client-profile/delete.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/client-profile/delete.ts)_

## `sc broker client-profile display`

Display a Client Profile from a Solace Event Broker.

```
USAGE
  $ sc broker client-profile display -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the client profile to display.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Display a Client Profile from a Solace Event Broker.

  Retrieves and displays detailed information about a specific Client Profile using the SEMP Monitor API.

EXAMPLES
  $ sc broker client-profile display --name=myProfile
```

_See code: [src/commands/broker/client-profile/display.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/client-profile/display.ts)_

## `sc broker client-profile list`

List Client Profiles from a Solace Event Broker.

```
USAGE
  $ sc broker client-profile list [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b <value>] [-v
    <value>] [-a] [--count <value>] [-n <value>] [-s <value>]

FLAGS
  -a, --all                   Display all client profiles (auto-pagination).
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          Filter client profiles by name. Supports * wildcard.
  -s, --select=<value>        Comma-separated list of attributes to display (max 10).
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.
      --count=<value>         [default: 10] Number of client profiles to display per page.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  List Client Profiles from a Solace Event Broker.

  Retrieves and displays Client Profiles from the specified Message VPN using the SEMP Monitor API.
  Supports filtering by name (with wildcards), custom attribute selection, and pagination.

EXAMPLES
  $ sc broker client-profile list

  $ sc broker client-profile list --count=20

  $ sc broker client-profile list --name="test*"

  $ sc broker client-profile list --select=clientProfileName,compressionEnabled,elidingEnabled

  $ sc broker client-profile list --all

  $ sc broker client-profile list --name="*prod*" --count=5 --all
```

_See code: [src/commands/broker/client-profile/list.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/client-profile/list.ts)_

## `sc broker client-profile update`

Update a Client Profile on a Solace Event Broker.

```
USAGE
  $ sc broker client-profile update -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>] [--allow-bridge-connections-enabled] [--allow-guaranteed-endpoint-create-durability
    all|durable|non-durable] [--allow-guaranteed-endpoint-create-enabled] [--allow-guaranteed-msg-receive-enabled]
    [--allow-guaranteed-msg-send-enabled] [--allow-shared-subscriptions-enabled] [--allow-transacted-sessions-enabled]
    [--api-queue-management-copy-from-on-create-name <value>] [--api-queue-management-copy-from-on-create-template-name
    <value>] [--compression-enabled] [--eliding-delay <value>] [--eliding-enabled]
    [--tls-allow-downgrade-to-plain-text-enabled] [--event-client-provisioned-endpoint-spool-usage-threshold <value>]
    [--event-connection-count-per-client-username-threshold <value>] [--event-egress-flow-count-threshold <value>]
    [--event-endpoint-count-per-client-username-threshold <value>] [--event-ingress-flow-count-threshold <value>]
    [--event-service-smf-connection-count-per-client-username-threshold <value>]
    [--event-service-web-connection-count-per-client-username-threshold <value>] [--event-subscription-count-threshold
    <value>] [--event-transacted-session-count-threshold <value>] [--event-transaction-count-threshold <value>]

FLAGS
  -b, --broker-name=<value>                                             Stored broker name. If not provided, uses the
                                                                        default broker.
  -n, --name=<value>                                                    (required) The name of the client profile to
                                                                        update.
  -v, --msg-vpn-name=<value>                                            The name of the Message VPN.
      --[no-]allow-bridge-connections-enabled                           Enable or disable allowing Bridge clients using
                                                                        the Client Profile to connect.
      --allow-guaranteed-endpoint-create-durability=<option>            The types of Queues and Topic Endpoints that
                                                                        clients can create.
                                                                        <options: all|durable|non-durable>
      --[no-]allow-guaranteed-endpoint-create-enabled                   Enable or disable allowing clients to create
                                                                        topic endpoints or queues.
      --[no-]allow-guaranteed-msg-receive-enabled                       Enable or disable allowing clients to receive
                                                                        guaranteed messages.
      --[no-]allow-guaranteed-msg-send-enabled                          Enable or disable allowing clients to send
                                                                        guaranteed messages.
      --[no-]allow-shared-subscriptions-enabled                         Enable or disable allowing shared subscriptions.
      --[no-]allow-transacted-sessions-enabled                          Enable or disable allowing clients to establish
                                                                        transacted sessions.
      --api-queue-management-copy-from-on-create-name=<value>           The name of a queue to copy settings from when a
                                                                        new queue is created by a client.
      --api-queue-management-copy-from-on-create-template-name=<value>  The name of a queue template to copy settings
                                                                        from when a new queue is created by a client.
      --broker-id=<value>                                               Stored broker identifier. If not provided, uses
                                                                        the default broker.
      --[no-]compression-enabled                                        Enable or disable allowing clients to use
                                                                        compression.
      --eliding-delay=<value>                                           The amount of time to delay the delivery of
                                                                        messages to clients, in milliseconds.
      --[no-]eliding-enabled                                            Enable or disable message eliding.
      --[no-]tls-allow-downgrade-to-plain-text-enabled                  Enable or disable allowing a client to downgrade
                                                                        an encrypted connection to plain text.

EVENT THRESHOLD FLAGS
  --event-client-provisioned-endpoint-spool-usage-threshold=<value>           Thresholds for the spool usage event of
                                                                              client-provisioned endpoints, relative to
                                                                              their max spool usage. Format
                                                                              <set>%:<clear>%, e.g. 80%:60% (percent
                                                                              only).
  --event-connection-count-per-client-username-threshold=<value>              Thresholds for the connections per client
                                                                              username event, relative to the max
                                                                              connection count per client username.
                                                                              Format <set>:<clear>, e.g. 80%:60%
                                                                              (percent) or 5000:4000 (absolute value).
  --event-egress-flow-count-threshold=<value>                                 Thresholds for the transmit flows event,
                                                                              relative to the max egress flow count.
                                                                              Format <set>:<clear>, e.g. 80%:60%
                                                                              (percent) or 5000:4000 (absolute value).
  --event-endpoint-count-per-client-username-threshold=<value>                Thresholds for the endpoints per client
                                                                              username event, relative to the max
                                                                              endpoint count per client username. Format
                                                                              <set>:<clear>, e.g. 80%:60% (percent) or
                                                                              5000:4000 (absolute value).
  --event-ingress-flow-count-threshold=<value>                                Thresholds for the receive flows event,
                                                                              relative to the max ingress flow count.
                                                                              Format <set>:<clear>, e.g. 80%:60%
                                                                              (percent) or 5000:4000 (absolute value).
  --event-service-smf-connection-count-per-client-username-threshold=<value>  Thresholds for the SMF connections per
                                                                              client username event, relative to the SMF
                                                                              max connection count per client username.
                                                                              Format <set>:<clear>, e.g. 80%:60%
                                                                              (percent) or 5000:4000 (absolute value).
  --event-service-web-connection-count-per-client-username-threshold=<value>  Thresholds for the web connections per
                                                                              client username event, relative to the web
                                                                              max connection count per client username.
                                                                              Format <set>:<clear>, e.g. 80%:60%
                                                                              (percent) or 5000:4000 (absolute value).
  --event-subscription-count-threshold=<value>                                Thresholds for the subscriptions event,
                                                                              relative to the max subscription count.
                                                                              Format <set>:<clear>, e.g. 80%:60%
                                                                              (percent) or 5000:4000 (absolute value).
  --event-transacted-session-count-threshold=<value>                          Thresholds for the transacted sessions
                                                                              event, relative to the max transacted
                                                                              session count. Format <set>:<clear>, e.g.
                                                                              80%:60% (percent) or 5000:4000 (absolute
                                                                              value).
  --event-transaction-count-threshold=<value>                                 Thresholds for the transactions event,
                                                                              relative to the max transaction count.
                                                                              Format <set>:<clear>, e.g. 80%:60%
                                                                              (percent) or 5000:4000 (absolute value).

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Update a Client Profile on a Solace Event Broker.

  Updates the configuration of an existing Client Profile. Only provided attributes will be updated (PATCH semantics).
  The updates are synchronized to HA mates and replication sites via config-sync.

EXAMPLES
  $ sc broker client-profile update --name=myProfile --compression-enabled

  $ sc broker client-profile update --name=myProfile --no-eliding-enabled

  $ sc broker client-profile update --name=myProfile --eliding-delay=100

  $ sc broker client-profile update --name=myProfile --event-egress-flow-count-threshold=90%:70%
```

_See code: [src/commands/broker/client-profile/update.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/client-profile/update.ts)_

## `sc broker client-username create`

Create a Client Username on a Solace Event Broker.

```
USAGE
  $ sc broker client-username create -u <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>] [--acl-profile-name <value>] [--client-profile-name <value>] [--enabled]
    [--guaranteed-endpoint-permission-override-enabled] [--password <value>] [--subscription-manager-enabled]

FLAGS
  -b, --broker-name=<value>                              Stored broker name. If not provided, uses the default broker.
  -u, --username=<value>                                 (required) The name of the Client Username to create.
  -v, --msg-vpn-name=<value>                             The name of the Message VPN.
      --acl-profile-name=<value>                         The ACL Profile name for authorization.
      --broker-id=<value>                                Stored broker identifier. If not provided, uses the default
                                                         broker.
      --client-profile-name=<value>                      The Client Profile name for connection settings.
      --enabled                                          Enable the Client Username. When disabled, clients cannot
                                                         connect.
      --guaranteed-endpoint-permission-override-enabled  Enable permission override for guaranteed endpoints.
      --password=<value>                                 Password for Client Username authentication.
      --subscription-manager-enabled                     Enable subscription management capability.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Create a Client Username on a Solace Event Broker.

  Any attribute missing from the request will be set to its default value. The creation of instances of this object are
  synchronized to HA mates and replication sites via config-sync.

  A Client Username represents a client that can connect to the broker with specific authentication and authorization
  settings.

EXAMPLES
  $ sc broker client-username create --username=user1

  $ sc broker client-username create --username=user1 --enabled

  $ sc broker client-username create --username=user1 --password=secret123 --acl-profile-name=custom-acl --client-profile-name=custom-profile

  $ sc broker client-username create --username=admin --enabled --subscription-manager-enabled --guaranteed-endpoint-permission-override-enabled
```

_See code: [src/commands/broker/client-username/create.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/client-username/create.ts)_

## `sc broker client-username delete`

Delete a Client Username from a Solace Event Broker.

```
USAGE
  $ sc broker client-username delete -u <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>] [--no-prompt]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -u, --username=<value>      (required) The name of the Client Username to delete.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.
      --no-prompt             Skip confirmation prompt and proceed with deletion.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Delete a Client Username from a Solace Event Broker.

  Deletes the specified Client Username from the Message VPN. This is a destructive operation that removes the Client
  Username. Any clients currently connected with this username will be disconnected.

  The deletion is synchronized to HA mates and replication sites via config-sync.

  By default, a confirmation prompt is shown before deletion. Use --no-prompt to skip confirmation.

EXAMPLES
  $ sc broker client-username delete --username=user1

  $ sc broker client-username delete --username=user1 --no-prompt
```

_See code: [src/commands/broker/client-username/delete.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/client-username/delete.ts)_

## `sc broker client-username display`

Display Client Username information from a Solace Event Broker.

```
USAGE
  $ sc broker client-username display -u <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -u, --username=<value>      (required) The name of the Client Username to display.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Display Client Username information from a Solace Event Broker.

  Retrieves and displays detailed information about a Client Username using the SEMP Monitor API, including
  configuration settings and associated profiles.

EXAMPLES
  $ sc broker client-username display --username=user1
```

_See code: [src/commands/broker/client-username/display.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/client-username/display.ts)_

## `sc broker client-username list`

List Client Usernames from a Solace Event Broker.

```
USAGE
  $ sc broker client-username list [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b <value>] [-v
    <value>] [-a] [-c <value>] [-s <value>] [-u <value>]

FLAGS
  -a, --all                   Display all Client Usernames (auto-pagination).
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -c, --count=<value>         [default: 10] Number of Client Usernames to display per page.
  -s, --select=<value>        Comma-separated list of attributes to display (max 10).
  -u, --username=<value>      Filter Client Usernames by name. Supports * wildcard.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  List Client Usernames from a Solace Event Broker.

  Retrieves and displays Client Usernames from the specified Message VPN using the SEMP Monitor API.
  Supports filtering by name (with wildcards), custom attribute selection, and pagination.

EXAMPLES
  $ sc broker client-username list

  $ sc broker client-username list --count=20

  $ sc broker client-username list --username="user*"

  $ sc broker client-username list --select=clientUsername,enabled,aclProfileName

  $ sc broker client-username list --all

  $ sc broker client-username list --username="admin*" --count=5 --all
```

_See code: [src/commands/broker/client-username/list.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/client-username/list.ts)_

## `sc broker client-username update`

Update a Client Username on a Solace Event Broker.

```
USAGE
  $ sc broker client-username update -u <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>] [--acl-profile-name <value>] [--client-profile-name <value>] [--enabled]
    [--guaranteed-endpoint-permission-override-enabled] [--password <value>] [--subscription-manager-enabled]

FLAGS
  -b, --broker-name=<value>                                   Stored broker name. If not provided, uses the default
                                                              broker.
  -u, --username=<value>                                      (required) The name of the Client Username to update.
  -v, --msg-vpn-name=<value>                                  The name of the Message VPN.
      --acl-profile-name=<value>                              The ACL Profile name for authorization.
      --broker-id=<value>                                     Stored broker identifier. If not provided, uses the
                                                              default broker.
      --client-profile-name=<value>                           The Client Profile name for connection settings.
      --[no-]enabled                                          Enable or disable the Client Username.
      --[no-]guaranteed-endpoint-permission-override-enabled  Enable or disable permission override for guaranteed
                                                              endpoints.
      --password=<value>                                      Update the password for authentication.
      --[no-]subscription-manager-enabled                     Enable or disable subscription management capability.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Update a Client Username on a Solace Event Broker.

  Any attribute missing from the request will be left unchanged. The update of instances of this object are synchronized
  to HA mates and replication sites via config-sync.

  Note: Modifying aclProfileName or clientProfileName while enabled may be service impacting as the Client Username will
  be temporarily disabled to apply the change.

EXAMPLES
  $ sc broker client-username update --username=user1 --enabled

  $ sc broker client-username update --username=user1 --no-enabled

  $ sc broker client-username update --username=user1 --acl-profile-name=new-acl

  $ sc broker client-username update --username=user1 --password=newPassword123

  $ sc broker client-username update --username=admin --subscription-manager-enabled --guaranteed-endpoint-permission-override-enabled
```

_See code: [src/commands/broker/client-username/update.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/client-username/update.ts)_

## `sc broker login basic`

Authorize the SC CLI to make SEMP API calls to a Solace Event Broker using Basic authentication.

```
USAGE
  $ sc broker login basic -b <value> -p <value> -u <value> [--json] [--log-level debug|warn|error|info|trace] [-v
    <value>] [--no-prompt] [-d]

FLAGS
  -b, --broker-name=<value>   (required) Name/identifier for the broker
  -d, --set-default           Set this broker as the default
  -p, --semp-port=<value>     (required) SEMP port number (1-65535)
  -u, --semp-url=<value>      (required) SEMP endpoint URL (must start with http:// or https://)
  -v, --msg-vpn-name=<value>  Default Message VPN name for this broker (used when --msg-vpn-name is not supplied to a
                              command)
      --no-prompt             Read credentials from SC_SEMP_USERNAME and SC_SEMP_PASSWORD environment variables

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Authorize the SC CLI to make SEMP API calls to a Solace Event Broker using Basic authentication.

  Stores broker credentials securely using encrypted local storage.
  Credentials are base64-encoded and encrypted before storage.

  If a broker with the same name already exists, you'll be prompted to overwrite.

EXAMPLES
  $ sc broker login basic --broker-name=dev-broker --semp-url=https://localhost --semp-port=8080

  $ sc broker login basic --broker-name=dev-broker --semp-url=https://localhost --semp-port=8080 --msg-vpn-name=default

  $ sc broker login basic --broker-name=ci-broker --semp-url=http://192.168.1.100 --semp-port=8080 --no-prompt

  $ sc broker login basic --broker-name=default-broker --semp-url=https://broker.example.com --semp-port=943 --set-default
```

_See code: [src/commands/broker/login/basic.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/login/basic.ts)_

## `sc broker login cloud`

Authorize the SC CLI to make SEMP API calls to a Solace Cloud Event Broker using Basic Authentication.

```
USAGE
  $ sc broker login cloud -b <value> [--json] [--log-level debug|warn|error|info|trace] [--no-prompt] [-o <value>] [-d]

FLAGS
  -b, --broker-name=<value>  (required) Name of the broker in Solace Cloud
  -d, --set-default          Set this broker as the default
  -o, --org-name=<value>     Solace Cloud organization name (uses default org if not specified)
      --no-prompt            Skip confirmation prompts for overwriting existing broker

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Authorize the SC CLI to make SEMP API calls to a Solace Cloud Event Broker using Basic Authentication.

  Retrieves SEMP credentials automatically from Event Broker Service using Solace Cloud REST API.
  Requires prior authentication to Solace Cloud (sc:account:login).

  The command will:
  1. Look up the broker by name in your Solace Cloud organization
  2. Retrieve SEMP endpoint details and credentials from Cloud API
  3. Store encrypted broker credentials locally for future use

  Required Cloud API permissions: Read access to Event Broker Services

EXAMPLES
  $ sc broker login cloud --broker-name=production-broker

  $ sc broker login cloud --broker-name=dev-broker --set-default

  $ sc broker login cloud --broker-name=staging-broker --org-name=my-org

  $ sc broker login cloud --broker-name=prod --no-prompt
```

_See code: [src/commands/broker/login/cloud.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/login/cloud.ts)_

## `sc broker login list`

List all authenticated brokers.

```
USAGE
  $ sc broker login list [--json] [--log-level debug|warn|error|info|trace]

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  List all authenticated brokers.

  Displays brokers you have logged into, including their authentication type, SEMP endpoints, and which one is set as
  default.

EXAMPLES
  $ sc broker login list
```

_See code: [src/commands/broker/login/list.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/login/list.ts)_

## `sc broker logout`

Logout from authenticated brokers.

```
USAGE
  $ sc broker logout [--json] [--log-level debug|warn|error|info|trace] [-a | -b <value>] [--no-prompt]

FLAGS
  -a, --all                  Logout from all brokers
  -b, --broker-name=<value>  Broker name to logout from
      --no-prompt            Skip confirmation prompt and assume Yes

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Logout from authenticated brokers.

  Removes locally stored broker credentials.
  Interactive mode allows selection with arrow keys and spacebar.

EXAMPLES
  $ sc broker logout

  $ sc broker logout --broker-name=dev-broker

  $ sc broker logout --all

  $ sc broker logout --broker-name=prod --no-prompt
```

_See code: [src/commands/broker/logout.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/logout.ts)_

## `sc broker msg-vpn create`

Create a Message VPN on a Solace Event Broker.

```
USAGE
  $ sc broker msg-vpn create -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [--authentication-basic-enabled] [--authentication-basic-type internal|ldap|none|radius] [--enabled]
    [--event-large-msg-threshold <value>] [--max-connection-count <value>] [--max-egress-flow-count <value>]
    [--max-endpoint-count <value>] [--max-ingress-flow-count <value>] [-s <value>] [--max-subscription-count <value>]
    [--max-transacted-session-count <value>] [--max-transaction-count <value>] [--event-connection-count-threshold
    <value>] [--event-egress-flow-count-threshold <value>] [--event-egress-msg-rate-threshold <value>]
    [--event-endpoint-count-threshold <value>] [--event-ingress-flow-count-threshold <value>]
    [--event-ingress-msg-rate-threshold <value>] [--event-msg-spool-usage-threshold <value>]
    [--event-service-amqp-connection-count-threshold <value>] [--event-service-mqtt-connection-count-threshold <value>]
    [--event-service-rest-incoming-connection-count-threshold <value>] [--event-service-smf-connection-count-threshold
    <value>] [--event-service-web-connection-count-threshold <value>] [--event-subscription-count-threshold <value>]
    [--event-transacted-session-count-threshold <value>] [--event-transaction-count-threshold <value>]

FLAGS
  -b, --broker-name=<value>                   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>                          (required) The name of the Message VPN to create.
  -s, --max-msg-spool-usage=<value>           The maximum message spool usage by the Message VPN, in megabytes (MB).
      --[no-]authentication-basic-enabled     Enable or disable basic authentication for clients connecting to the
                                              Message VPN.
      --authentication-basic-type=<option>    The type of basic authentication to use for clients connecting to the
                                              Message VPN.
                                              <options: internal|ldap|none|radius>
      --broker-id=<value>                     Stored broker identifier. If not provided, uses the default broker.
      --[no-]enabled                          Enable (default) or disable the Message VPN.
      --event-large-msg-threshold=<value>     The threshold, in kilobytes, after which a message is considered to be
                                              large.
      --max-connection-count=<value>          The maximum number of client connections to the Message VPN.
      --max-egress-flow-count=<value>         The maximum number of transmit flows that can be created in the Message
                                              VPN.
      --max-endpoint-count=<value>            The maximum number of Queues and Topic Endpoints that can be created in
                                              the Message VPN.
      --max-ingress-flow-count=<value>        The maximum number of receive flows that can be created in the Message
                                              VPN.
      --max-subscription-count=<value>        The maximum number of local subscriptions that can be added to the Message
                                              VPN.
      --max-transacted-session-count=<value>  The maximum number of transacted sessions that can be created in the
                                              Message VPN.
      --max-transaction-count=<value>         The maximum number of transactions that can be created in the Message VPN.

EVENT THRESHOLD FLAGS
  --event-connection-count-threshold=<value>                        Thresholds for the client connections event,
                                                                    relative to the max connection count. Format
                                                                    <set>:<clear>, e.g. 80%:60% (percent) or 5000:4000
                                                                    (absolute value).
  --event-egress-flow-count-threshold=<value>                       Thresholds for the transmit flows event, relative to
                                                                    the max egress flow count. Format <set>:<clear>,
                                                                    e.g. 80%:60% (percent) or 5000:4000 (absolute
                                                                    value).
  --event-egress-msg-rate-threshold=<value>                         Thresholds for the egress message rate event, in
                                                                    messages per second. Format <set>:<clear>, e.g.
                                                                    5000:4000 (absolute value only).
  --event-endpoint-count-threshold=<value>                          Thresholds for the endpoints event, relative to the
                                                                    max endpoint count. Format <set>:<clear>, e.g.
                                                                    80%:60% (percent) or 5000:4000 (absolute value).
  --event-ingress-flow-count-threshold=<value>                      Thresholds for the receive flows event, relative to
                                                                    the max ingress flow count. Format <set>:<clear>,
                                                                    e.g. 80%:60% (percent) or 5000:4000 (absolute
                                                                    value).
  --event-ingress-msg-rate-threshold=<value>                        Thresholds for the ingress message rate event, in
                                                                    messages per second. Format <set>:<clear>, e.g.
                                                                    5000:4000 (absolute value only).
  --event-msg-spool-usage-threshold=<value>                         Thresholds for the message spool usage event,
                                                                    relative to the max message spool usage. Format
                                                                    <set>:<clear>, e.g. 80%:60% (percent) or 5000:4000
                                                                    (absolute value).
  --event-service-amqp-connection-count-threshold=<value>           Thresholds for the AMQP client connections event,
                                                                    relative to the AMQP max connection count. Format
                                                                    <set>:<clear>, e.g. 80%:60% (percent) or 5000:4000
                                                                    (absolute value).
  --event-service-mqtt-connection-count-threshold=<value>           Thresholds for the MQTT client connections event,
                                                                    relative to the MQTT max connection count. Format
                                                                    <set>:<clear>, e.g. 80%:60% (percent) or 5000:4000
                                                                    (absolute value).
  --event-service-rest-incoming-connection-count-threshold=<value>  Thresholds for the incoming REST client connections
                                                                    event, relative to the REST incoming max connection
                                                                    count. Format <set>:<clear>, e.g. 80%:60% (percent)
                                                                    or 5000:4000 (absolute value).
  --event-service-smf-connection-count-threshold=<value>            Thresholds for the SMF client connections event,
                                                                    relative to the SMF max connection count. Format
                                                                    <set>:<clear>, e.g. 80%:60% (percent) or 5000:4000
                                                                    (absolute value).
  --event-service-web-connection-count-threshold=<value>            Thresholds for the web client connections event,
                                                                    relative to the web max connection count. Format
                                                                    <set>:<clear>, e.g. 80%:60% (percent) or 5000:4000
                                                                    (absolute value).
  --event-subscription-count-threshold=<value>                      Thresholds for the subscriptions event, relative to
                                                                    the max subscription count. Format <set>:<clear>,
                                                                    e.g. 80%:60% (percent) or 5000:4000 (absolute
                                                                    value).
  --event-transacted-session-count-threshold=<value>                Thresholds for the transacted sessions event,
                                                                    relative to the max transacted session count. Format
                                                                    <set>:<clear>, e.g. 80%:60% (percent) or 5000:4000
                                                                    (absolute value).
  --event-transaction-count-threshold=<value>                       Thresholds for the transactions event, relative to
                                                                    the max transaction count. Format <set>:<clear>,
                                                                    e.g. 80%:60% (percent) or 5000:4000 (absolute
                                                                    value).

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Create a Message VPN on a Solace Event Broker.

EXAMPLES
  $ sc broker msg-vpn create --name=myVpn

  $ sc broker msg-vpn create --name=myVpn --no-enabled --max-connection-count=100 --max-msg-spool-usage=1024

  $ sc broker msg-vpn create --name=myVpn --authentication-basic-type=internal --authentication-basic-enabled

  $ sc broker msg-vpn create --name=myVpn --event-connection-count-threshold=80%:60% --event-egress-msg-rate-threshold=4000000:3000000
```

_See code: [src/commands/broker/msg-vpn/create.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/msg-vpn/create.ts)_

## `sc broker msg-vpn delete`

Delete a Message VPN from a Solace Event Broker.

```
USAGE
  $ sc broker msg-vpn delete -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [--no-prompt]

FLAGS
  -b, --broker-name=<value>  Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>         (required) The name of the Message VPN to delete.
      --broker-id=<value>    Stored broker identifier. If not provided, uses the default broker.
      --no-prompt            Skip confirmation prompt and proceed with deletion.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Delete a Message VPN from a Solace Event Broker.

  This is a destructive operation that removes the Message VPN and all of its configuration.

  By default, a confirmation prompt is shown before deletion. Use --no-prompt to skip confirmation.

EXAMPLES
  $ sc broker msg-vpn delete --name=myVpn

  $ sc broker msg-vpn delete --name=myVpn --no-prompt
```

_See code: [src/commands/broker/msg-vpn/delete.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/msg-vpn/delete.ts)_

## `sc broker msg-vpn display`

Display Message VPN information from a Solace Event Broker.

```
USAGE
  $ sc broker msg-vpn display -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>]

FLAGS
  -b, --broker-name=<value>  Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>         (required) The name of the Message VPN to display.
      --broker-id=<value>    Stored broker identifier. If not provided, uses the default broker.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Display Message VPN information from a Solace Event Broker.

  Retrieves and displays detailed information about a Message VPN using the SEMP Monitor API, including operational
  state, statistics, and configuration.

EXAMPLES
  $ sc broker msg-vpn display --name=myVpn
```

_See code: [src/commands/broker/msg-vpn/display.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/msg-vpn/display.ts)_

## `sc broker msg-vpn list`

List Message VPNs from a Solace Event Broker.

```
USAGE
  $ sc broker msg-vpn list [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b <value>] [-a] [-c
    <value>] [-n <value>] [-s <value>]

FLAGS
  -a, --all                  Display all Message VPNs (auto-pagination).
  -b, --broker-name=<value>  Stored broker name. If not provided, uses the default broker.
  -c, --count=<value>        [default: 10] Number of Message VPNs to display per page.
  -n, --name=<value>         Filter Message VPNs by name. Supports * wildcard.
  -s, --select=<value>       Comma-separated list of attributes to display (max 10).
      --broker-id=<value>    Stored broker identifier. If not provided, uses the default broker.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  List Message VPNs from a Solace Event Broker.

  Retrieves and displays Message VPNs using the SEMP Monitor API.
  Supports filtering by name (with wildcards), custom attribute selection, and pagination.
  Refer to the SEMP Monitor API docs for available attributes.

EXAMPLES
  $ sc broker msg-vpn list

  $ sc broker msg-vpn list --count=20

  $ sc broker msg-vpn list --name="prod*"

  $ sc broker msg-vpn list --select=msgVpnName,enabled,connectionCount

  $ sc broker msg-vpn list --all
```

_See code: [src/commands/broker/msg-vpn/list.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/msg-vpn/list.ts)_

## `sc broker msg-vpn update`

Update a Message VPN on a Solace Event Broker.

```
USAGE
  $ sc broker msg-vpn update -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [--authentication-basic-enabled] [--authentication-basic-type internal|ldap|none|radius] [--enabled]
    [--event-large-msg-threshold <value>] [--max-connection-count <value>] [--max-egress-flow-count <value>]
    [--max-endpoint-count <value>] [--max-ingress-flow-count <value>] [-s <value>] [--max-subscription-count <value>]
    [--max-transacted-session-count <value>] [--max-transaction-count <value>] [--event-connection-count-threshold
    <value>] [--event-egress-flow-count-threshold <value>] [--event-egress-msg-rate-threshold <value>]
    [--event-endpoint-count-threshold <value>] [--event-ingress-flow-count-threshold <value>]
    [--event-ingress-msg-rate-threshold <value>] [--event-msg-spool-usage-threshold <value>]
    [--event-service-amqp-connection-count-threshold <value>] [--event-service-mqtt-connection-count-threshold <value>]
    [--event-service-rest-incoming-connection-count-threshold <value>] [--event-service-smf-connection-count-threshold
    <value>] [--event-service-web-connection-count-threshold <value>] [--event-subscription-count-threshold <value>]
    [--event-transacted-session-count-threshold <value>] [--event-transaction-count-threshold <value>]

FLAGS
  -b, --broker-name=<value>                   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>                          (required) The name of the Message VPN to update.
  -s, --max-msg-spool-usage=<value>           The maximum message spool usage by the Message VPN, in megabytes (MB).
      --[no-]authentication-basic-enabled     Enable or disable basic authentication for clients connecting to the
                                              Message VPN.
      --authentication-basic-type=<option>    The type of basic authentication to use for clients connecting to the
                                              Message VPN.
                                              <options: internal|ldap|none|radius>
      --broker-id=<value>                     Stored broker identifier. If not provided, uses the default broker.
      --[no-]enabled                          Enable or disable the Message VPN.
      --event-large-msg-threshold=<value>     The threshold, in kilobytes, after which a message is considered to be
                                              large.
      --max-connection-count=<value>          The maximum number of client connections to the Message VPN.
      --max-egress-flow-count=<value>         The maximum number of transmit flows that can be created in the Message
                                              VPN.
      --max-endpoint-count=<value>            The maximum number of Queues and Topic Endpoints that can be created in
                                              the Message VPN.
      --max-ingress-flow-count=<value>        The maximum number of receive flows that can be created in the Message
                                              VPN.
      --max-subscription-count=<value>        The maximum number of local subscriptions that can be added to the Message
                                              VPN.
      --max-transacted-session-count=<value>  The maximum number of transacted sessions that can be created in the
                                              Message VPN.
      --max-transaction-count=<value>         The maximum number of transactions that can be created in the Message VPN.

EVENT THRESHOLD FLAGS
  --event-connection-count-threshold=<value>                        Thresholds for the client connections event,
                                                                    relative to the max connection count. Format
                                                                    <set>:<clear>, e.g. 80%:60% (percent) or 5000:4000
                                                                    (absolute value).
  --event-egress-flow-count-threshold=<value>                       Thresholds for the transmit flows event, relative to
                                                                    the max egress flow count. Format <set>:<clear>,
                                                                    e.g. 80%:60% (percent) or 5000:4000 (absolute
                                                                    value).
  --event-egress-msg-rate-threshold=<value>                         Thresholds for the egress message rate event, in
                                                                    messages per second. Format <set>:<clear>, e.g.
                                                                    5000:4000 (absolute value only).
  --event-endpoint-count-threshold=<value>                          Thresholds for the endpoints event, relative to the
                                                                    max endpoint count. Format <set>:<clear>, e.g.
                                                                    80%:60% (percent) or 5000:4000 (absolute value).
  --event-ingress-flow-count-threshold=<value>                      Thresholds for the receive flows event, relative to
                                                                    the max ingress flow count. Format <set>:<clear>,
                                                                    e.g. 80%:60% (percent) or 5000:4000 (absolute
                                                                    value).
  --event-ingress-msg-rate-threshold=<value>                        Thresholds for the ingress message rate event, in
                                                                    messages per second. Format <set>:<clear>, e.g.
                                                                    5000:4000 (absolute value only).
  --event-msg-spool-usage-threshold=<value>                         Thresholds for the message spool usage event,
                                                                    relative to the max message spool usage. Format
                                                                    <set>:<clear>, e.g. 80%:60% (percent) or 5000:4000
                                                                    (absolute value).
  --event-service-amqp-connection-count-threshold=<value>           Thresholds for the AMQP client connections event,
                                                                    relative to the AMQP max connection count. Format
                                                                    <set>:<clear>, e.g. 80%:60% (percent) or 5000:4000
                                                                    (absolute value).
  --event-service-mqtt-connection-count-threshold=<value>           Thresholds for the MQTT client connections event,
                                                                    relative to the MQTT max connection count. Format
                                                                    <set>:<clear>, e.g. 80%:60% (percent) or 5000:4000
                                                                    (absolute value).
  --event-service-rest-incoming-connection-count-threshold=<value>  Thresholds for the incoming REST client connections
                                                                    event, relative to the REST incoming max connection
                                                                    count. Format <set>:<clear>, e.g. 80%:60% (percent)
                                                                    or 5000:4000 (absolute value).
  --event-service-smf-connection-count-threshold=<value>            Thresholds for the SMF client connections event,
                                                                    relative to the SMF max connection count. Format
                                                                    <set>:<clear>, e.g. 80%:60% (percent) or 5000:4000
                                                                    (absolute value).
  --event-service-web-connection-count-threshold=<value>            Thresholds for the web client connections event,
                                                                    relative to the web max connection count. Format
                                                                    <set>:<clear>, e.g. 80%:60% (percent) or 5000:4000
                                                                    (absolute value).
  --event-subscription-count-threshold=<value>                      Thresholds for the subscriptions event, relative to
                                                                    the max subscription count. Format <set>:<clear>,
                                                                    e.g. 80%:60% (percent) or 5000:4000 (absolute
                                                                    value).
  --event-transacted-session-count-threshold=<value>                Thresholds for the transacted sessions event,
                                                                    relative to the max transacted session count. Format
                                                                    <set>:<clear>, e.g. 80%:60% (percent) or 5000:4000
                                                                    (absolute value).
  --event-transaction-count-threshold=<value>                       Thresholds for the transactions event, relative to
                                                                    the max transaction count. Format <set>:<clear>,
                                                                    e.g. 80%:60% (percent) or 5000:4000 (absolute
                                                                    value).

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Update a Message VPN on a Solace Event Broker.

  Any attribute missing from the request will be left unchanged.

EXAMPLES
  $ sc broker msg-vpn update --name=myVpn --enabled

  $ sc broker msg-vpn update --name=myVpn --max-connection-count=200 --max-msg-spool-usage=2048

  $ sc broker msg-vpn update --name=myVpn --no-enabled

  $ sc broker msg-vpn update --name=myVpn --event-msg-spool-usage-threshold=90%:75%
```

_See code: [src/commands/broker/msg-vpn/update.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/msg-vpn/update.ts)_

## `sc broker queue-template create`

Create a Queue Template on a Solace Event Broker.

```
USAGE
  $ sc broker queue-template create -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>] [-a exclusive|non-exclusive] [--dead-msg-queue <value>] [--durability-override
    none|non-durable|durable] [--max-bind-count <value>] [--max-delivered-unacked-msgs-per-flow <value>] [--max-msg-size
    <value>] [-s <value>] [--max-redelivery-count <value>] [--max-ttl <value>] [-p
    consume|delete|modify-topic|no-access|read-only] [-f <value>] [--event-bind-count-threshold <value>]
    [--event-msg-spool-usage-threshold <value>] [--event-reject-low-priority-msg-limit-threshold <value>]

FLAGS
  -a, --access-type=<option>                         The access type for queues created from this template.
                                                     <options: exclusive|non-exclusive>
  -b, --broker-name=<value>                          Stored broker name. If not provided, uses the default broker.
  -f, --queue-name-filter=<value>                    A wildcarded pattern to match queue names for applying this
                                                     template. Supports * and > wildcards.
  -n, --name=<value>                                 (required) The name of the queue template to create.
  -p, --permission=<option>                          The permission level for all consumers of queues created from this
                                                     template, excluding the owner.
                                                     <options: consume|delete|modify-topic|no-access|read-only>
  -s, --max-msg-spool-usage=<value>                  The maximum message spool usage allowed by queues created from this
                                                     template, in megabytes (MB).
  -v, --msg-vpn-name=<value>                         The name of the Message VPN.
      --broker-id=<value>                            Stored broker identifier. If not provided, uses the default broker.
      --dead-msg-queue=<value>                       The name of the Dead Message Queue.
      --durability-override=<option>                 Controls the durability of queues created from this template,
                                                     overriding the requested durability.
                                                     <options: none|non-durable|durable>
      --max-bind-count=<value>                       The maximum number of consumer flows that can bind to queues
                                                     created from this template.
      --max-delivered-unacked-msgs-per-flow=<value>  The maximum number of messages delivered but not acknowledged per
                                                     flow.
      --max-msg-size=<value>                         The maximum message size allowed in queues created from this
                                                     template, in bytes.
      --max-redelivery-count=<value>                 The maximum number of times a message will be redelivered before it
                                                     is discarded or moved to the DMQ.
      --max-ttl=<value>                              The maximum time in seconds a message can stay in queues created
                                                     from this template when respect-ttl-enabled is true.

EVENT THRESHOLD FLAGS
  --event-bind-count-threshold=<value>                     Thresholds for the consumer flows event, relative to the max
                                                           bind count. Format <set>:<clear>, e.g. 80%:60% (percent) or
                                                           5000:4000 (absolute value).
  --event-msg-spool-usage-threshold=<value>                Thresholds for the message spool usage event, relative to the
                                                           max message spool usage. Format <set>:<clear>, e.g. 80%:60%
                                                           (percent) or 5000:4000 (absolute value).
  --event-reject-low-priority-msg-limit-threshold=<value>  Thresholds for the low-priority messages rejected event,
                                                           relative to the reject low priority message limit. Format
                                                           <set>:<clear>, e.g. 80%:60% (percent) or 5000:4000 (absolute
                                                           value).

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Create a Queue Template on a Solace Event Broker.

  Any attribute missing from the request will be set to its default value. The creation of instances of this object are
  synchronized to HA mates and replication sites via config-sync.

EXAMPLES
  $ sc broker queue-template create --name=myTemplate

  $ sc broker queue-template create --name=myTemplate --access-type=non-exclusive --max-msg-spool-usage=1024 --permission=consume

  $ sc broker queue-template create --name=myTemplate --queue-name-filter="order.*"

  $ sc broker queue-template create --name=myTemplate --event-bind-count-threshold=80%:60%
```

_See code: [src/commands/broker/queue-template/create.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/queue-template/create.ts)_

## `sc broker queue-template delete`

Delete a Queue Template from a Solace Event Broker.

```
USAGE
  $ sc broker queue-template delete -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>] [--no-prompt]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the queue template to delete.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.
      --no-prompt             Skip confirmation prompt and proceed with deletion.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Delete a Queue Template from a Solace Event Broker.

  Deletes the specified queue template from the Message VPN. This is a destructive operation that removes the template
  configuration.

  The deletion is synchronized to HA mates and replication sites via config-sync.

  By default, a confirmation prompt is shown before deletion. Use --no-prompt to skip confirmation.

EXAMPLES
  $ sc broker queue-template delete --name=myTemplate

  $ sc broker queue-template delete --name=myTemplate --no-prompt
```

_See code: [src/commands/broker/queue-template/delete.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/queue-template/delete.ts)_

## `sc broker queue-template display`

Display queue template information from a Solace Event Broker.

```
USAGE
  $ sc broker queue-template display -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the queue template to display.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Display queue template information from a Solace Event Broker.

  Retrieves and displays detailed information about a queue template using the SEMP Monitor API, including configuration
  and state.

EXAMPLES
  $ sc broker queue-template display --name=myTemplate
```

_See code: [src/commands/broker/queue-template/display.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/queue-template/display.ts)_

## `sc broker queue-template list`

List queue templates from a Solace Event Broker.

```
USAGE
  $ sc broker queue-template list [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b <value>] [-v
    <value>] [-a] [-c <value>] [-n <value>] [-s <value>]

FLAGS
  -a, --all                   Display all queue templates (auto-pagination).
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -c, --count=<value>         [default: 10] Number of queue templates to display per page.
  -n, --name=<value>          Filter queue templates by name. Supports * wildcard.
  -s, --select=<value>        Comma-separated list of attributes to display (max 10).
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  List queue templates from a Solace Event Broker.

  Retrieves and displays queue templates from the specified Message VPN using the SEMP Monitor API.
  Supports filtering by name (with wildcards), custom attribute selection, and pagination.

EXAMPLES
  $ sc broker queue-template list

  $ sc broker queue-template list --count=20

  $ sc broker queue-template list --name="order*"

  $ sc broker queue-template list --select=queueTemplateName,permission,maxMsgSpoolUsage

  $ sc broker queue-template list --all

  $ sc broker queue-template list --name="*test*" --count=5 --all
```

_See code: [src/commands/broker/queue-template/list.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/queue-template/list.ts)_

## `sc broker queue-template update`

Update a Queue Template on a Solace Event Broker.

```
USAGE
  $ sc broker queue-template update -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>] [-a exclusive|non-exclusive] [--dead-msg-queue <value>] [--durability-override
    none|non-durable|durable] [--max-bind-count <value>] [--max-delivered-unacked-msgs-per-flow <value>] [--max-msg-size
    <value>] [-s <value>] [--max-redelivery-count <value>] [--max-ttl <value>] [-p
    consume|delete|modify-topic|no-access|read-only] [-f <value>] [--event-bind-count-threshold <value>]
    [--event-msg-spool-usage-threshold <value>] [--event-reject-low-priority-msg-limit-threshold <value>]

FLAGS
  -a, --access-type=<option>                         The access type for queues created from this template.
                                                     <options: exclusive|non-exclusive>
  -b, --broker-name=<value>                          Stored broker name. If not provided, uses the default broker.
  -f, --queue-name-filter=<value>                    A wildcarded pattern to match queue names for applying this
                                                     template. Supports * and > wildcards.
  -n, --name=<value>                                 (required) The name of the queue template to update.
  -p, --permission=<option>                          The permission level for all consumers of queues created from this
                                                     template, excluding the owner.
                                                     <options: consume|delete|modify-topic|no-access|read-only>
  -s, --max-msg-spool-usage=<value>                  The maximum message spool usage allowed by queues created from this
                                                     template, in megabytes (MB).
  -v, --msg-vpn-name=<value>                         The name of the Message VPN.
      --broker-id=<value>                            Stored broker identifier. If not provided, uses the default broker.
      --dead-msg-queue=<value>                       The name of the Dead Message Queue.
      --durability-override=<option>                 Controls the durability of queues created from this template,
                                                     overriding the requested durability.
                                                     <options: none|non-durable|durable>
      --max-bind-count=<value>                       The maximum number of consumer flows that can bind to queues
                                                     created from this template.
      --max-delivered-unacked-msgs-per-flow=<value>  The maximum number of messages delivered but not acknowledged per
                                                     flow.
      --max-msg-size=<value>                         The maximum message size allowed in queues created from this
                                                     template, in bytes.
      --max-redelivery-count=<value>                 The maximum number of times a message will be redelivered before it
                                                     is discarded or moved to the DMQ.
      --max-ttl=<value>                              The maximum time in seconds a message can stay in queues created
                                                     from this template when respect-ttl-enabled is true.

EVENT THRESHOLD FLAGS
  --event-bind-count-threshold=<value>                     Thresholds for the consumer flows event, relative to the max
                                                           bind count. Format <set>:<clear>, e.g. 80%:60% (percent) or
                                                           5000:4000 (absolute value).
  --event-msg-spool-usage-threshold=<value>                Thresholds for the message spool usage event, relative to the
                                                           max message spool usage. Format <set>:<clear>, e.g. 80%:60%
                                                           (percent) or 5000:4000 (absolute value).
  --event-reject-low-priority-msg-limit-threshold=<value>  Thresholds for the low-priority messages rejected event,
                                                           relative to the reject low priority message limit. Format
                                                           <set>:<clear>, e.g. 80%:60% (percent) or 5000:4000 (absolute
                                                           value).

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Update a Queue Template on a Solace Event Broker.

  Any attribute missing from the request will be left unchanged. The update of instances of this object are synchronized
  to HA mates and replication sites via config-sync.

EXAMPLES
  $ sc broker queue-template update --name=myTemplate --permission=consume

  $ sc broker queue-template update --name=myTemplate --max-msg-spool-usage=1024 --max-ttl=3600

  $ sc broker queue-template update --name=myTemplate --queue-name-filter="order.*"

  $ sc broker queue-template update --name=myTemplate --event-msg-spool-usage-threshold=90%:70%
```

_See code: [src/commands/broker/queue-template/update.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/queue-template/update.ts)_

## `sc broker queue create`

Create a Queue on a Solace Event Broker.

```
USAGE
  $ sc broker queue create -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>] [-a exclusive|non-exclusive] [--dead-msg-queue <value>] [--egress-enabled] [--ingress-enabled]
    [-s <value>] [--max-redelivery-count <value>] [--max-ttl <value>] [-o <value>] [-p
    consume|delete|modify-topic|no-access|read-only] [--respect-ttl-enabled] [--event-bind-count-threshold <value>]
    [--event-msg-spool-usage-threshold <value>] [--event-reject-low-priority-msg-limit-threshold <value>]

FLAGS
  -a, --access-type=<option>          The access type for the queue.
                                      <options: exclusive|non-exclusive>
  -b, --broker-name=<value>           Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>                  (required) The name of the queue to create.
  -o, --owner=<value>                 The client username that owns the queue and has permission equivalent to delete.
  -p, --permission=<option>           [default: consume] The permission level for all consumers of the queue, excluding
                                      the owner.
                                      <options: consume|delete|modify-topic|no-access|read-only>
  -s, --max-msg-spool-usage=<value>   The maximum message spool usage allowed by the queue, in megabytes (MB).
  -v, --msg-vpn-name=<value>          The name of the Message VPN.
      --broker-id=<value>             Stored broker identifier. If not provided, uses the default broker.
      --dead-msg-queue=<value>        The name of the Dead Message Queue.
      --[no-]egress-enabled           Enable or disable egress (message consumption) from the queue.
      --[no-]ingress-enabled          Enable or disable ingress (message reception) to the queue.
      --max-redelivery-count=<value>  The maximum number of times a message will be redelivered before it is discarded
                                      or moved to the DMQ.
      --max-ttl=<value>               The maximum time in seconds a message can stay in the queue when
                                      respect-ttl-enabled is true.
      --[no-]respect-ttl-enabled      Enable or disable the respecting of the time-to-live (TTL) for messages.

EVENT THRESHOLD FLAGS
  --event-bind-count-threshold=<value>                     Thresholds for the consumer flows event, relative to the max
                                                           bind count. Format <set>:<clear>, e.g. 80%:60% (percent) or
                                                           5000:4000 (absolute value).
  --event-msg-spool-usage-threshold=<value>                Thresholds for the message spool usage event, relative to the
                                                           max message spool usage. Format <set>:<clear>, e.g. 80%:60%
                                                           (percent) or 5000:4000 (absolute value).
  --event-reject-low-priority-msg-limit-threshold=<value>  Thresholds for the low-priority messages rejected event,
                                                           relative to the reject low priority message limit. Format
                                                           <set>:<clear>, e.g. 80%:60% (percent) or 5000:4000 (absolute
                                                           value).

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Create a Queue on a Solace Event Broker.

EXAMPLES
  $ sc broker queue create --name=myQueue

  $ sc broker queue create --name=myQueue --access-type=non-exclusive --max-msg-spool-usage=1024 --egress-enabled --ingress-enabled

  $ sc broker queue create --name=myQueue --event-bind-count-threshold=80%:60% --event-msg-spool-usage-threshold=25%:18%
```

_See code: [src/commands/broker/queue/create.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/queue/create.ts)_

## `sc broker queue delete`

Delete a Queue from a Solace Event Broker.

```
USAGE
  $ sc broker queue delete -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>] [--no-prompt]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the queue to delete.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.
      --no-prompt             Skip confirmation prompt and proceed with deletion.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Delete a Queue from a Solace Event Broker.

  This is a destructive operation that removes the queue and deletes any messages persisted on the queue.

  By default, a confirmation prompt is shown before deletion. Use --no-prompt to skip confirmation.

EXAMPLES
  $ sc broker queue delete --name=myQueue

  $ sc broker queue delete --queue-name=myQueue --no-prompt
```

_See code: [src/commands/broker/queue/delete.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/queue/delete.ts)_

## `sc broker queue display`

Display queue information from a Solace Event Broker.

```
USAGE
  $ sc broker queue display -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>] [-s]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the queue to display.
  -s, --show-subscriptions    Display only queue subscriptions without queue details.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Display queue information from a Solace Event Broker.

  Retrieves and displays detailed information about a queue using the SEMP Monitor API, including operational state,
  statistics, and configuration.

EXAMPLES
  $ sc broker queue display --queue-name=myQueue

  $ sc broker queue display --queue-name=myQueue --show-subscriptions
```

_See code: [src/commands/broker/queue/display.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/queue/display.ts)_

## `sc broker queue list`

List queues from a Solace Event Broker.

```
USAGE
  $ sc broker queue list [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b <value>] [-v
    <value>] [-a] [-c <value>] [-n <value>] [-s <value>]

FLAGS
  -a, --all                   Display all queues (auto-pagination).
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -c, --count=<value>         [default: 10] Number of queues to display per page.
  -n, --name=<value>          Filter queues by name. Supports * wildcard.
  -s, --select=<value>        Comma-separated list of attributes to display (max 10).
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  List queues from a Solace Event Broker.

  Retrieves and displays queues from the specified Message VPN using the SEMP Monitor API.
  Supports filtering by name (with wildcards), custom attribute selection, and pagination.
  Refer to the SEMP Monitor API docs for available attributes.

EXAMPLES
  $ sc broker queue list

  $ sc broker queue list --count=20

  $ sc broker queue list --name="order*"

  $ sc broker queue list --select=queueName,owner,maxMsgSpoolUsage

  $ sc broker queue list --all

  $ sc broker queue list --name="*test*" --count=5 --all
```

_See code: [src/commands/broker/queue/list.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/queue/list.ts)_

## `sc broker queue subscriptions create`

Create a topic subscription on a Queue in a Solace Event Broker.

```
USAGE
  $ sc broker queue subscriptions create -n <value> -t <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value>
    | -b <value>] [-v <value>]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the queue to add the subscription to.
  -t, --topic=<value>         (required) The subscription topic to add to the queue.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Create a topic subscription on a Queue in a Solace Event Broker.

  Guaranteed messages published to topics matching the subscription will be delivered to the queue.

  Subscriptions use topic pattern matching which can include wildcards:
  - '*' matches exactly one level in the topic hierarchy
  - '>' matches one or more levels at the end of the topic

  Multiple subscriptions can be added to a single queue.

EXAMPLES
  $ sc broker queue subscriptions create --name=myQueue --topic=orders/> 

  $ sc broker queue subscriptions create --name=myQueue --topic=events/user/*
```

_See code: [src/commands/broker/queue/subscriptions/create.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/queue/subscriptions/create.ts)_

## `sc broker queue subscriptions delete`

Delete a topic subscription from a Queue in a Solace Event Broker.

```
USAGE
  $ sc broker queue subscriptions delete -n <value> -t <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value>
    | -b <value>] [-v <value>] [--no-prompt]

FLAGS
  -b, --broker-name=<value>   Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>          (required) The name of the queue to remove the subscription from.
  -t, --topic=<value>         (required) The subscription topic to remove from the queue.
  -v, --msg-vpn-name=<value>  The name of the Message VPN.
      --broker-id=<value>     Stored broker identifier. If not provided, uses the default broker.
      --no-prompt             Skip confirmation prompt and proceed with deletion.

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Delete a topic subscription from a Queue in a Solace Event Broker.

  This is a destructive operation that removes the subscription.

  By default, a confirmation prompt is shown before deletion. Use --no-prompt to skip confirmation.

EXAMPLES
  $ sc broker queue subscriptions delete --name=myQueue --topic=orders/>

  $ sc broker queue subscriptions delete --name=myQueue --topic=orders/> --no-prompt
```

_See code: [src/commands/broker/queue/subscriptions/delete.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/queue/subscriptions/delete.ts)_

## `sc broker queue update`

Update a Queue on a Solace Event Broker.

```
USAGE
  $ sc broker queue update -n <value> [--json] [--log-level debug|warn|error|info|trace] [--broker-id <value> | -b
    <value>] [-v <value>] [-a exclusive|non-exclusive] [--dead-msg-queue <value>] [--egress-enabled] [--ingress-enabled]
    [-s <value>] [--max-redelivery-count <value>] [--max-ttl <value>] [-o <value>] [-p
    consume|delete|modify-topic|no-access|read-only] [--respect-ttl-enabled] [--event-bind-count-threshold <value>]
    [--event-msg-spool-usage-threshold <value>] [--event-reject-low-priority-msg-limit-threshold <value>]

FLAGS
  -a, --access-type=<option>          The access type for the queue.
                                      <options: exclusive|non-exclusive>
  -b, --broker-name=<value>           Stored broker name. If not provided, uses the default broker.
  -n, --name=<value>                  (required) The name of the queue to update.
  -o, --owner=<value>                 The client username that owns the queue and has permission equivalent to delete.
  -p, --permission=<option>           The permission level for all consumers of the queue, excluding the owner.
                                      <options: consume|delete|modify-topic|no-access|read-only>
  -s, --max-msg-spool-usage=<value>   The maximum message spool usage allowed by the queue, in megabytes (MB).
  -v, --msg-vpn-name=<value>          The name of the Message VPN.
      --broker-id=<value>             Stored broker identifier. If not provided, uses the default broker.
      --dead-msg-queue=<value>        The name of the Dead Message Queue.
      --[no-]egress-enabled           Enable or disable egress (message consumption) from the queue.
      --[no-]ingress-enabled          Enable or disable ingress (message reception) to the queue.
      --max-redelivery-count=<value>  The maximum number of times a message will be redelivered before it is discarded
                                      or moved to the DMQ.
      --max-ttl=<value>               The maximum time in seconds a message can stay in the queue when
                                      respect-ttl-enabled is true.
      --[no-]respect-ttl-enabled      Enable or disable the respecting of the time-to-live (TTL) for messages.

EVENT THRESHOLD FLAGS
  --event-bind-count-threshold=<value>                     Thresholds for the consumer flows event, relative to the max
                                                           bind count. Format <set>:<clear>, e.g. 80%:60% (percent) or
                                                           5000:4000 (absolute value).
  --event-msg-spool-usage-threshold=<value>                Thresholds for the message spool usage event, relative to the
                                                           max message spool usage. Format <set>:<clear>, e.g. 80%:60%
                                                           (percent) or 5000:4000 (absolute value).
  --event-reject-low-priority-msg-limit-threshold=<value>  Thresholds for the low-priority messages rejected event,
                                                           relative to the reject low priority message limit. Format
                                                           <set>:<clear>, e.g. 80%:60% (percent) or 5000:4000 (absolute
                                                           value).

GLOBAL FLAGS
  --json                Format output as json.
  --log-level=<option>  [default: info, env: SC_LOG_LEVEL] Specify level for logging.
                        <options: debug|warn|error|info|trace>

DESCRIPTION
  Update a Queue on a Solace Event Broker.

  Any attribute missing from the request will be left unchanged.

EXAMPLES
  $ sc broker queue update --name=myQueue --egress-enabled

  $ sc broker queue update --name=myQueue --max-msg-spool-usage=1024 --max-ttl=3600

  $ sc broker queue update --name=myQueue --no-egress-enabled

  $ sc broker queue update --name=myQueue --event-msg-spool-usage-threshold=90%:70%
```

_See code: [src/commands/broker/queue/update.ts](https://github.com/dishantlangayan/sc-plugin-broker/blob/v0.14.0/src/commands/broker/queue/update.ts)_
<!-- commandsstop -->
