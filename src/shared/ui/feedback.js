/**
 * Toast / 确认弹窗（纯 DOM + CSS，不依赖图标字体；样式见 shared/styles/feedback.css）
 */

/**
 * @param {string} message
 * @param {'success'|'error'|'info'|'warning'} [type]
 * @param {number} [durationMs]
 */
export function showToast(message, type = 'success', durationMs = 2500) {
  const existing = document.querySelector('.h5-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `h5-toast h5-toast--${type}`;
  toast.setAttribute('role', 'status');
  toast.textContent = message;
  document.body.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('h5-toast--show'));

  setTimeout(() => {
    toast.classList.remove('h5-toast--show');
    setTimeout(() => toast.remove(), 280);
  }, durationMs);
}

/**
 * @param {string} message
 * @param {() => void} onConfirm
 * @param {() => void} [onCancel]
 */
export function showConfirm(message, onConfirm, onCancel) {
  const existing = document.querySelector('.h5-confirm');
  if (existing) existing.remove();

  const wrap = document.createElement('div');
  wrap.className = 'h5-confirm';
  wrap.setAttribute('role', 'dialog');
  wrap.innerHTML = `
    <div class="h5-confirm__backdrop" data-act="cancel"></div>
    <div class="h5-confirm__panel">
      <p class="h5-confirm__msg"></p>
      <div class="h5-confirm__actions">
        <button type="button" class="h5-confirm__btn h5-confirm__btn--ghost" data-act="cancel">取消</button>
        <button type="button" class="h5-confirm__btn h5-confirm__btn--primary" data-act="ok">确定</button>
      </div>
    </div>
  `;
  wrap.querySelector('.h5-confirm__msg').textContent = message;
  document.body.appendChild(wrap);

  requestAnimationFrame(() => wrap.classList.add('h5-confirm--show'));

  function close() {
    wrap.classList.remove('h5-confirm--show');
    setTimeout(() => wrap.remove(), 200);
  }

  wrap.addEventListener('click', (e) => {
    const t = /** @type {HTMLElement} */ (e.target);
    const act = t?.dataset?.act;
    if (act === 'ok') {
      close();
      onConfirm();
    } else if (act === 'cancel') {
      close();
      if (typeof onCancel === 'function') onCancel();
    }
  });
}
