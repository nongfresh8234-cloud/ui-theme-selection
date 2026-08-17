import test from 'node:test'
import assert from 'node:assert/strict'
import {
  DEFAULT_SETTINGS,
  readSettings,
  writeSettings
} from './settingsStorage.js'

test('readSettings returns defaults when nothing is saved', () => {
  const storage = { getItem: () => null }
  assert.deepEqual(readSettings(storage), DEFAULT_SETTINGS)
})

test('readSettings loads valid settings from app-settings', () => {
  const storage = {
    getItem: (key) => key === 'app-settings'
      ? JSON.stringify({ theme: 'dark', language: 'th' })
      : null
  }
  assert.deepEqual(readSettings(storage), { theme: 'dark', language: 'th' })
})

test('readSettings falls back to defaults for malformed JSON', () => {
  const storage = { getItem: () => '{broken-json' }
  assert.deepEqual(readSettings(storage), DEFAULT_SETTINGS)
})

test('readSettings falls back to defaults for unsupported values', () => {
  const storage = {
    getItem: () => JSON.stringify({ theme: 'blue', language: 'jp' })
  }
  assert.deepEqual(readSettings(storage), DEFAULT_SETTINGS)
})

test('writeSettings writes required JSON shape to app-settings', () => {
  let savedKey = ''
  let savedValue = ''
  const storage = {
    setItem: (key, value) => {
      savedKey = key
      savedValue = value
    }
  }
  writeSettings(storage, { theme: 'dark', language: 'th' })
  assert.equal(savedKey, 'app-settings')
  assert.deepEqual(JSON.parse(savedValue), { theme: 'dark', language: 'th' })
})
