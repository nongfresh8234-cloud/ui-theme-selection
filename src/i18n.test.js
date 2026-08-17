import test from 'node:test'
import assert from 'node:assert/strict'
import { getText } from './i18n.js'

test('English copy matches the assignment examples', () => {
  const text = getText('en')
  assert.equal(text.welcome, 'Welcome')
  assert.equal(text.previewMessage, 'This is your preference preview.')
})

test('Thai copy matches the assignment examples', () => {
  const text = getText('th')
  assert.equal(text.welcome, 'ยินดีต้อนรับ')
  assert.equal(text.previewMessage, 'นี่คือหน้าตัวอย่างการตั้งค่า')
})
