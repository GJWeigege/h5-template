/**
 * 通用工具函数（防抖、节流、浅/深拷贝等）
 */

/**
 * @param {Function} fn
 * @param {number} waitMs
 * @returns {Function}
 */
export function debounce(fn, waitMs = 300) {
  let t = null;
  return function debounced(...args) {
    if (t) clearTimeout(t);
    t = setTimeout(() => {
      t = null;
      fn.apply(this, args);
    }, waitMs);
  };
}

/**
 * @param {Function} fn
 * @param {number} waitMs
 * @returns {Function}
 */
export function throttle(fn, waitMs = 300) {
  let last = 0;
  let trailingTimer = null;
  return function throttled(...args) {
    const now = Date.now();
    if (now - last >= waitMs) {
      last = now;
      fn.apply(this, args);
      return;
    }
    if (!trailingTimer) {
      trailingTimer = setTimeout(() => {
        trailingTimer = null;
        last = Date.now();
        fn.apply(this, args);
      }, waitMs - (now - last));
    }
  };
}

/**
 * @param {*} v
 * @returns {boolean}
 */
export function isPlainObject(v) {
  return Object.prototype.toString.call(v) === '[object Object]';
}

/**
 * 简单深拷贝（支持 JSON 可序列化数据；含 Date/RegExp 等需自行扩展）
 * @param {*} value
 * @returns {*}
 */
export function deepClone(value) {
  if (value === null || typeof value !== 'object') return value;
  return JSON.parse(JSON.stringify(value));
}
