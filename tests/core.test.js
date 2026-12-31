import test from 'node:test';
import assert from 'node:assert/strict';

import { defineComponent } from '../assets/relax-core.js';

function createRegistry() {
  const components = new Map();

  return {
    get(name) {
      return components.get(name);
    },

    define(name, component) {
      if (components.has(name)) {
        throw new Error(`Component already registered: ${name}`);
      }

      components.set(name, component);
    }
  };
}

test('registers a new component', () => {
  const registry = createRegistry();

  class Component {}

  const result = defineComponent(
    'relax-test',
    Component,
    registry
  );

  assert.equal(result, Component);
  assert.equal(registry.get('relax-test'), Component);
});

test('does not register a component twice', () => {
  const registry = createRegistry();

  class OriginalComponent {}
  class ReplacementComponent {}

  defineComponent(
    'relax-test',
    OriginalComponent,
    registry
  );

  const result = defineComponent(
    'relax-test',
    ReplacementComponent,
    registry
  );

  assert.equal(result, OriginalComponent);
  assert.equal(registry.get('relax-test'), OriginalComponent);
});

test('registers independent components separately', () => {
  const registry = createRegistry();

  class FirstComponent {}
  class SecondComponent {}

  defineComponent('relax-first', FirstComponent, registry);
  defineComponent('relax-second', SecondComponent, registry);

  assert.equal(registry.get('relax-first'), FirstComponent);
  assert.equal(registry.get('relax-second'), SecondComponent);
});
