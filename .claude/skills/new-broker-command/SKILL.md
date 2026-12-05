---
name: new-broker-command
description: Create new commands that use the Solace SEMP API to perform operations on an Event Broker.
---

When creating new commands:
- Replicate the proven patterns from broker:queue commands, including:
- Extend `ScBrokerCommand` base class (provides auto-resolution of broker, msgVpnName, sempConn)
- Using consistent flag naming (kebab-case → camelCase API mapping)
- Implementing pagination with user confirmation for list operations
- Following established test patterns with Mocha + Chai + Sinon
- Create limited set of tests that validate core functionality and not comprehensive tests
- Verify there are no linting error by running the tests

## Event thresholds

Many SEMP objects have `event*Threshold` sub-objects (`{setPercent, clearPercent}` or `{setValue, clearValue}`). Don't hand-roll flags for these — use `src/lib/event-thresholds.ts`:
- Add a registry (`as const satisfies readonly ThresholdDef<...>[]`) listing each `apiField`, a short description and its supported `modes` (check the swagger — some are percent-only or value-only), plus a matching `*EventThresholds` interface in `src/types/event-threshold.ts` that the request/monitor types extend
- `...thresholdFlags(REGISTRY)` in `flags` generates one `--event-*-threshold=<set>:<clear>` flag per threshold (`%` suffix = percent) under the EVENT THRESHOLD help group
- Spread `...buildThresholdBody(REGISTRY, flags)` into the request body
- Wrap data passed to `printObjectAsKeyValueTable` with `formatThresholdsForDisplay(...)` so nested thresholds don't print as `[object Object]`

## Additional resources

- For create, update, and delete commands use the Config SEMP API, see [semp-v2-swagger-config.json](semp-v2-swagger-config.json)
- For display and list commands, see [semp-v2-swagger-monitor.json](semp-v2-swagger-monitor.json)
- For test helper methods, see [README.md](../../../test/helpers/README.md)