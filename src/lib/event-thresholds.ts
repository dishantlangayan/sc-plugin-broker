import {Flags} from '@oclif/core'
import {OptionFlag} from '@oclif/core/interfaces'

import {
  ClientProfileEventThresholds,
  EventThreshold,
  MsgVpnEventThresholds,
  QueueEventThresholds,
} from '../types/event-threshold.js'

export type ThresholdMode = 'percent' | 'value'

export interface ThresholdDef<F extends string = string> {
  apiField: F
  description: string
  modes: readonly ThresholdMode[]
}

const BOTH: readonly ThresholdMode[] = ['percent', 'value']
const PERCENT_ONLY: readonly ThresholdMode[] = ['percent']
const VALUE_ONLY: readonly ThresholdMode[] = ['value']

/**
 * Event thresholds of a Queue, also used by Queue Templates
 */
export const QUEUE_EVENT_THRESHOLDS = [
  {
    apiField: 'eventBindCountThreshold',
    description: 'Thresholds for the consumer flows event, relative to the max bind count.',
    modes: BOTH,
  },
  {
    apiField: 'eventMsgSpoolUsageThreshold',
    description: 'Thresholds for the message spool usage event, relative to the max message spool usage.',
    modes: BOTH,
  },
  {
    apiField: 'eventRejectLowPriorityMsgLimitThreshold',
    description: 'Thresholds for the low-priority messages rejected event, relative to the reject low priority message limit.',
    modes: BOTH,
  },
] as const satisfies readonly ThresholdDef<keyof QueueEventThresholds>[]

/**
 * Event thresholds of a Client Profile
 */
export const CLIENT_PROFILE_EVENT_THRESHOLDS = [
  {
    apiField: 'eventClientProvisionedEndpointSpoolUsageThreshold',
    description: 'Thresholds for the spool usage event of client-provisioned endpoints, relative to their max spool usage.',
    modes: PERCENT_ONLY,
  },
  {
    apiField: 'eventConnectionCountPerClientUsernameThreshold',
    description: 'Thresholds for the connections per client username event, relative to the max connection count per client username.',
    modes: BOTH,
  },
  {
    apiField: 'eventEgressFlowCountThreshold',
    description: 'Thresholds for the transmit flows event, relative to the max egress flow count.',
    modes: BOTH,
  },
  {
    apiField: 'eventEndpointCountPerClientUsernameThreshold',
    description: 'Thresholds for the endpoints per client username event, relative to the max endpoint count per client username.',
    modes: BOTH,
  },
  {
    apiField: 'eventIngressFlowCountThreshold',
    description: 'Thresholds for the receive flows event, relative to the max ingress flow count.',
    modes: BOTH,
  },
  {
    apiField: 'eventServiceSmfConnectionCountPerClientUsernameThreshold',
    description: 'Thresholds for the SMF connections per client username event, relative to the SMF max connection count per client username.',
    modes: BOTH,
  },
  {
    apiField: 'eventServiceWebConnectionCountPerClientUsernameThreshold',
    description: 'Thresholds for the web connections per client username event, relative to the web max connection count per client username.',
    modes: BOTH,
  },
  {
    apiField: 'eventSubscriptionCountThreshold',
    description: 'Thresholds for the subscriptions event, relative to the max subscription count.',
    modes: BOTH,
  },
  {
    apiField: 'eventTransactedSessionCountThreshold',
    description: 'Thresholds for the transacted sessions event, relative to the max transacted session count.',
    modes: BOTH,
  },
  {
    apiField: 'eventTransactionCountThreshold',
    description: 'Thresholds for the transactions event, relative to the max transaction count.',
    modes: BOTH,
  },
] as const satisfies readonly ThresholdDef<keyof ClientProfileEventThresholds>[]

/**
 * Event thresholds of a Message VPN
 */
export const MSG_VPN_EVENT_THRESHOLDS = [
  {
    apiField: 'eventConnectionCountThreshold',
    description: 'Thresholds for the client connections event, relative to the max connection count.',
    modes: BOTH,
  },
  {
    apiField: 'eventEgressFlowCountThreshold',
    description: 'Thresholds for the transmit flows event, relative to the max egress flow count.',
    modes: BOTH,
  },
  {
    apiField: 'eventEgressMsgRateThreshold',
    description: 'Thresholds for the egress message rate event, in messages per second.',
    modes: VALUE_ONLY,
  },
  {
    apiField: 'eventEndpointCountThreshold',
    description: 'Thresholds for the endpoints event, relative to the max endpoint count.',
    modes: BOTH,
  },
  {
    apiField: 'eventIngressFlowCountThreshold',
    description: 'Thresholds for the receive flows event, relative to the max ingress flow count.',
    modes: BOTH,
  },
  {
    apiField: 'eventIngressMsgRateThreshold',
    description: 'Thresholds for the ingress message rate event, in messages per second.',
    modes: VALUE_ONLY,
  },
  {
    apiField: 'eventMsgSpoolUsageThreshold',
    description: 'Thresholds for the message spool usage event, relative to the max message spool usage.',
    modes: BOTH,
  },
  {
    apiField: 'eventServiceAmqpConnectionCountThreshold',
    description: 'Thresholds for the AMQP client connections event, relative to the AMQP max connection count.',
    modes: BOTH,
  },
  {
    apiField: 'eventServiceMqttConnectionCountThreshold',
    description: 'Thresholds for the MQTT client connections event, relative to the MQTT max connection count.',
    modes: BOTH,
  },
  {
    apiField: 'eventServiceRestIncomingConnectionCountThreshold',
    description: 'Thresholds for the incoming REST client connections event, relative to the REST incoming max connection count.',
    modes: BOTH,
  },
  {
    apiField: 'eventServiceSmfConnectionCountThreshold',
    description: 'Thresholds for the SMF client connections event, relative to the SMF max connection count.',
    modes: BOTH,
  },
  {
    apiField: 'eventServiceWebConnectionCountThreshold',
    description: 'Thresholds for the web client connections event, relative to the web max connection count.',
    modes: BOTH,
  },
  {
    apiField: 'eventSubscriptionCountThreshold',
    description: 'Thresholds for the subscriptions event, relative to the max subscription count.',
    modes: BOTH,
  },
  {
    apiField: 'eventTransactedSessionCountThreshold',
    description: 'Thresholds for the transacted sessions event, relative to the max transacted session count.',
    modes: BOTH,
  },
  {
    apiField: 'eventTransactionCountThreshold',
    description: 'Thresholds for the transactions event, relative to the max transaction count.',
    modes: BOTH,
  },
] as const satisfies readonly ThresholdDef<keyof MsgVpnEventThresholds>[]

// Tail-recursive so long field names stay within TypeScript's instantiation depth limit
type KebabCase<S extends string, Acc extends string = ''> = S extends `${infer H}${infer T}`
  ? KebabCase<T, `${Acc}${H extends Lowercase<H> ? H : `-${Lowercase<H>}`}`>
  : Acc

export type ThresholdFlags<D extends readonly ThresholdDef[]> = {
  [K in D[number] as KebabCase<K['apiField']>]: OptionFlag<EventThreshold | undefined>
}

export type ThresholdBody<D extends readonly ThresholdDef[]> = {
  [K in D[number]['apiField']]?: EventThreshold
}

const THRESHOLD_PART = /^(\d+)(%?)$/

function toFlagName(apiField: string): string {
  return apiField.replaceAll(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
}

function describeModes(modes: readonly ThresholdMode[]): string {
  if (modes.length === 2) return 'Format <set>:<clear>, e.g. 80%:60% (percent) or 5000:4000 (absolute value).'
  return modes[0] === 'percent'
    ? 'Format <set>%:<clear>%, e.g. 80%:60% (percent only).'
    : 'Format <set>:<clear>, e.g. 5000:4000 (absolute value only).'
}

/**
 * Parses a `<set>:<clear>` threshold flag value. A `%` suffix on both parts selects percent mode,
 * no suffix selects absolute value mode.
 */
export function parseThreshold(input: string, def: ThresholdDef): EventThreshold {
  const format = 'expected <set>:<clear>, e.g. 80%:60% or 5000:4000'
  const parts = input.trim().split(':')
  if (parts.length !== 2) throw new Error(`Invalid threshold '${input}': ${format}.`)

  const [set, clear] = parts.map((p) => THRESHOLD_PART.exec(p.trim()))
  if (!set || !clear) throw new Error(`Invalid threshold '${input}': ${format}.`)

  const setIsPercent = set[2] === '%'
  if (setIsPercent !== (clear[2] === '%')) {
    throw new Error(`Invalid threshold '${input}': set and clear must both be percentages or both be absolute values.`)
  }

  const mode: ThresholdMode = setIsPercent ? 'percent' : 'value'
  if (!def.modes.includes(mode)) {
    throw new Error(`Invalid threshold '${input}': this threshold only accepts ${def.modes[0] === 'percent' ? 'percentages' : 'absolute values'}.`)
  }

  const setNum = Number(set[1])
  const clearNum = Number(clear[1])
  if (mode === 'percent' && (setNum > 100 || clearNum > 100)) {
    throw new Error(`Invalid threshold '${input}': percentages must be between 0 and 100.`)
  }

  if (clearNum > setNum) {
    throw new Error(`Invalid threshold '${input}': the clear threshold must not be greater than the set threshold.`)
  }

  return mode === 'percent' ? {clearPercent: clearNum, setPercent: setNum} : {clearValue: clearNum, setValue: setNum}
}

/**
 * Generates one `--event-*-threshold` flag per threshold definition, grouped under EVENT THRESHOLD in help.
 */
export function thresholdFlags<const D extends readonly ThresholdDef[]>(defs: D): ThresholdFlags<D> {
  const flags: Record<string, OptionFlag<EventThreshold | undefined>> = {}
  for (const def of defs) {
    flags[toFlagName(def.apiField)] = Flags.custom<EventThreshold>({
      description: `${def.description} ${describeModes(def.modes)}`,
      helpGroup: 'EVENT THRESHOLD',
      async parse(input) {
        return parseThreshold(input, def)
      },
    })()
  }

  return flags as ThresholdFlags<D>
}

/**
 * Builds the SEMP request fields for the threshold flags that were provided.
 */
export function buildThresholdBody<const D extends readonly ThresholdDef[]>(
  defs: D,
  flags: Record<string, unknown>,
): ThresholdBody<D> {
  const body: Record<string, EventThreshold> = {}
  for (const def of defs) {
    const value = flags[toFlagName(def.apiField)] as EventThreshold | undefined
    if (value !== undefined) body[def.apiField] = value
  }

  return body as ThresholdBody<D>
}

function formatThreshold(t: EventThreshold): string {
  const parts: string[] = []
  if (t.setPercent !== undefined || t.clearPercent !== undefined) {
    parts.push(`set ${t.setPercent ?? '-'}% / clear ${t.clearPercent ?? '-'}%`)
  }

  if (t.setValue !== undefined || t.clearValue !== undefined) {
    parts.push(`set ${t.setValue ?? '-'} / clear ${t.clearValue ?? '-'}`)
  }

  return parts.join('; ')
}

/**
 * Returns a shallow copy of a SEMP object with nested event threshold objects rendered as readable
 * strings, for use with printObjectAsKeyValueTable. The raw response should still be returned for --json.
 */
export function formatThresholdsForDisplay(data: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(data).map(([key, value]) =>
      key.endsWith('Threshold') && value !== null && typeof value === 'object'
        ? [key, formatThreshold(value as EventThreshold)]
        : [key, value],
    ),
  )
}
