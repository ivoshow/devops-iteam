import test from 'node:test';
import assert from 'node:assert/strict';
import { availability, services } from '../src/status.js';
test('dois de três serviços operacionais', () => assert.equal(availability(services), 67));
test('lista vazia', () => assert.equal(availability([]), 0));
test('todos operacionais', () => assert.equal(availability([{ operational: true }]), 100));
test('todos indisponíveis', () => assert.equal(availability([{ operational: false }]), 0));
