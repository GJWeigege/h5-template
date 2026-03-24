/**
 * DOM 轻量工具（参考 cemetaai-pure-js-v7 中 $ / $$ 用法，便于页面脚本）
 */

/**
 * @param {string} selector
 * @param {ParentNode} [root]
 * @returns {Element|null}
 */
export function $(selector, root = document) {
  return root.querySelector(selector);
}

/**
 * @param {string} selector
 * @param {ParentNode} [root]
 * @returns {NodeListOf<Element>}
 */
export function $$(selector, root = document) {
  return root.querySelectorAll(selector);
}

/**
 * @param {string} templateId - <template id="...">
 * @returns {DocumentFragment}
 */
export function cloneTemplate(templateId) {
  const el = document.getElementById(templateId);
  if (!el || el.tagName !== 'TEMPLATE') {
    throw new Error(`Template not found: ${templateId}`);
  }
  return el.content.cloneNode(true);
}
