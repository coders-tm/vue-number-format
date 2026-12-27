import { mount } from '@vue/test-utils'
import { directive } from '../../src'

describe('v-number directive', () => {
  it('should emit input event with the new value on input', async () => {
    const wrapper = mount({
      template: `<input v-number="options" type="text" :value="value" />`,
      directives: {
        number: directive
      },
      data() {
        return {
          value: 123456.893,
          options: {
            decimal: ',',
            separator: '.',
            prefix: 'Rs.',
            suffix: '%'
          }
        }
      }
    })

    const input = wrapper.find('input')
    expect(input.element.value).toBe('Rs.123.456,89%')

    await input.trigger('blur')
    expect(input.element.value).toBe('Rs.123.456,89%')

    input.setValue('1234,568')
    expect(input.element.value).toBe('Rs.1.234,568%')

    await input.trigger('blur')
    expect(input.element.value).toBe('Rs.1.234,57%')
  })

  it.each([{ prefix: 'Rs.' }, { suffix: 'Rs.' }])('should ignore a decimal in %o when typing', async (options) => {
    const wrapper = mount({
      template: `<input v-number="options" type="text" />`,
      directives: { number: directive },
      data() {
        return { options }
      }
    })
    const input = wrapper.find('input')
    const typeDecimal = () => input.element.dispatchEvent(new KeyboardEvent('keydown', { key: '.', cancelable: true, bubbles: true }))

    await input.setValue('12')
    expect(typeDecimal()).toBe(true)
    await input.setValue('12.3')
    expect(typeDecimal()).toBe(false)
  })
})
