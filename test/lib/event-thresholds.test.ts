import {
  buildThresholdBody,
  formatThresholdsForDisplay,
  MSG_VPN_EVENT_THRESHOLDS,
  parseThreshold,
  QUEUE_EVENT_THRESHOLDS,
} from '../../src/lib/event-thresholds.js'
import {expect} from '../helpers/index.js'

describe('event-thresholds', () => {
  const bindCount = QUEUE_EVENT_THRESHOLDS[0]
  const egressMsgRate = MSG_VPN_EVENT_THRESHOLDS.find((d) => d.apiField === 'eventEgressMsgRateThreshold')!

  describe('parseThreshold', () => {
    it('should parse percentages and absolute values', () => {
      expect(parseThreshold('80%:60%', bindCount)).to.deep.equal({clearPercent: 60, setPercent: 80})
      expect(parseThreshold('5000:4000', bindCount)).to.deep.equal({clearValue: 4000, setValue: 5000})
    })

    it('should reject mixed modes and malformed input', () => {
      expect(() => parseThreshold('80%:60', bindCount)).to.throw(/both be percentages or both be absolute/)
      expect(() => parseThreshold('80%', bindCount)).to.throw(/expected <set>:<clear>/)
      expect(() => parseThreshold('60%:80%', bindCount)).to.throw(/must not be greater than the set/)
      expect(() => parseThreshold('120%:60%', bindCount)).to.throw(/between 0 and 100/)
    })

    it('should reject a mode the threshold does not support', () => {
      expect(() => parseThreshold('80%:60%', egressMsgRate)).to.throw(/only accepts absolute values/)
    })
  })

  describe('buildThresholdBody', () => {
    it('should map provided flags to API fields and omit unset ones', () => {
      const body = buildThresholdBody(QUEUE_EVENT_THRESHOLDS, {
        'event-bind-count-threshold': {clearPercent: 60, setPercent: 80},
        name: 'q1',
      })

      expect(body).to.deep.equal({eventBindCountThreshold: {clearPercent: 60, setPercent: 80}})
    })
  })

  describe('formatThresholdsForDisplay', () => {
    it('should render threshold objects as strings and leave other fields unchanged', () => {
      const result = formatThresholdsForDisplay({
        eventBindCountThreshold: {clearPercent: 60, setPercent: 80},
        eventLargeMsgThreshold: 1024,
        eventMsgSpoolUsageThreshold: {clearValue: 4000, setValue: 5000},
        queueName: 'q1',
      })

      expect(result).to.deep.equal({
        eventBindCountThreshold: 'set 80% / clear 60%',
        eventLargeMsgThreshold: 1024,
        eventMsgSpoolUsageThreshold: 'set 5000 / clear 4000',
        queueName: 'q1',
      })
    })
  })
})
