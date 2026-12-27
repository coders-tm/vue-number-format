import { mount } from '@vue/test-utils'
import { directive } from '../../src'

describe('v-number directive', () => {
  it('should emit input event within range', async () => {
    const wrapper = mount({
      template: `<input v-number="options" type="text" :value="value" />`,
      directives: {
        number: directive
      },
      data() {
        return {
          value: 1.536,
          options: {
            min: 0,
            max: 50
          }
        }
      }
    })

    const input = wrapper.find('input')
    expect(input.element.value).toBe('1.54')

    input.setValue('1234.529')
    expect(input.element.value).toBe('1,234.529')
    await input.trigger('blur')
    expect(input.element.value).toBe('50')

    input.setValue('-1234.568')
    expect(input.element.value).toBe('-1,234.568')
    await input.trigger('blur')
    expect(input.element.value).toBe('0')

    input.setValue('12.568')
    expect(input.element.value).toBe('12.568')
    await input.trigger('blur')
    expect(input.element.value).toBe('12.57')
  })

  it('should keep the configured limits at full scale with reverse fill', async () => {
    const wrapper = mount({
      template: `<input v-number="options" type="text" />`,
      directives: { number: directive },
      data() {
        return { options: { reverseFill: true, max: 100, min: -12.5 } }
      }
    })
    const input = wrapper.find('input')

    await input.setValue('10100')
    expect(input.element.value).toBe('101.00')
    await input.trigger('blur')
    expect(input.element.value).toBe('100.00')

    await input.setValue('-1300')
    await input.trigger('blur')
    expect(input.element.value).toBe('-12.50')
  })
})
