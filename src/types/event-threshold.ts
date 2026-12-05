/**
 * SEMP event threshold type definitions
 *
 * SEMP requires these fields in pairs: setPercent with clearPercent, or setValue with clearValue.
 * A percent pair conflicts with a value pair.
 */
export interface EventThreshold {
  clearPercent?: number
  clearValue?: number
  setPercent?: number
  setValue?: number
}

/**
 * Event thresholds of a Queue (also used by Queue Templates)
 */
export interface QueueEventThresholds {
  eventBindCountThreshold?: EventThreshold
  eventMsgSpoolUsageThreshold?: EventThreshold
  eventRejectLowPriorityMsgLimitThreshold?: EventThreshold
}

/**
 * Event thresholds of a Client Profile
 */
export interface ClientProfileEventThresholds {
  eventClientProvisionedEndpointSpoolUsageThreshold?: EventThreshold
  eventConnectionCountPerClientUsernameThreshold?: EventThreshold
  eventEgressFlowCountThreshold?: EventThreshold
  eventEndpointCountPerClientUsernameThreshold?: EventThreshold
  eventIngressFlowCountThreshold?: EventThreshold
  eventServiceSmfConnectionCountPerClientUsernameThreshold?: EventThreshold
  eventServiceWebConnectionCountPerClientUsernameThreshold?: EventThreshold
  eventSubscriptionCountThreshold?: EventThreshold
  eventTransactedSessionCountThreshold?: EventThreshold
  eventTransactionCountThreshold?: EventThreshold
}

/**
 * Event thresholds of a Message VPN
 */
export interface MsgVpnEventThresholds {
  eventConnectionCountThreshold?: EventThreshold
  eventEgressFlowCountThreshold?: EventThreshold
  eventEgressMsgRateThreshold?: EventThreshold
  eventEndpointCountThreshold?: EventThreshold
  eventIngressFlowCountThreshold?: EventThreshold
  eventIngressMsgRateThreshold?: EventThreshold
  eventMsgSpoolUsageThreshold?: EventThreshold
  eventServiceAmqpConnectionCountThreshold?: EventThreshold
  eventServiceMqttConnectionCountThreshold?: EventThreshold
  eventServiceRestIncomingConnectionCountThreshold?: EventThreshold
  eventServiceSmfConnectionCountThreshold?: EventThreshold
  eventServiceWebConnectionCountThreshold?: EventThreshold
  eventSubscriptionCountThreshold?: EventThreshold
  eventTransactedSessionCountThreshold?: EventThreshold
  eventTransactionCountThreshold?: EventThreshold
}
