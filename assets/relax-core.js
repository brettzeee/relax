/**
 * RELAX Core
 *
 * Shared utilities for native browser components.
 * No external runtime dependencies.
 */

/**
 * Register a custom element only if it has not
 * already been registered.
 *
 * @param {string} name
 * @param {CustomElementConstructor} component
 * @param {CustomElementRegistry} registry
 * @returns {CustomElementConstructor}
 */
export function defineComponent(
  name,
  component,
  registry = globalThis.customElements
) {
  const existing = registry.get(name);

  if (existing) {
    return existing;
  }

  registry.define(name, component);

  return component;
}
