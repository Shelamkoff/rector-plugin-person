// @ts-check
import { CropperDialog } from '@shelamkoff/cropper'
import { copyThemeProperties } from '@shelamkoff/rector-model/shared/editorDom.js'
import { createSvgIcon } from '@shelamkoff/rector-model/shared/editorIcons.js'
import { setTrustedHtml } from '@shelamkoff/rector-model/shared/sanitize/sanitizeHtml.js'

const CROP_CANCEL_ICON = createSvgIcon('<path d="m6 6 12 12M6 18 18 6"/>', 14)
const CROP_APPLY_ICON = createSvgIcon('<path d="m5 12 4 4L19 6"/>', 14)
const cropperThemeProperties = [
  '--oe-transition', '--oe-danger', '--oe-danger-light', '--oe-danger-alpha', '--oe-success', '--oe-success-alpha',
  '--oe-overlay-dark', '--oe-surface-elevated', '--oe-surface-2', '--oe-border', '--oe-dialog-border', '--oe-dialog-radius',
  '--oe-text-1', '--oe-text-2', '--oe-text-on-accent', '--oe-accent', '--oe-accent-hover', '--oe-row-hover', '--oe-focus-ring',
  '--oe-control-height', '--oe-control-height-compact', '--oe-control-radius', '--oe-control-font-size', '--oe-control-line-height',
]

/**
 * Prepare a detached dialog. The avatar task owns opening and disposal.
 * @param {File} file
 * @param {HTMLElement} wrapper
 * @param {{ t(key: string, fallback: string): string }} runtimeContext
 */
export function createAvatarCropper(file, wrapper, runtimeContext) {
  const view = wrapper.ownerDocument.defaultView
  const viewportSize = Math.max(1, Math.min(360, (view?.innerWidth ?? 424) - 64, (view?.innerHeight ?? 536) - 176))
  const dialog = new CropperDialog(file, {
    viewportSize,
    theme: wrapper.closest('.oe-theme-light') ? 'light' : 'dark',
    title: runtimeContext.t('cropTitle', 'Crop avatar'),
    confirmText: runtimeContext.t('cropConfirm', 'Apply'),
    cancelText: runtimeContext.t('cropCancel', 'Cancel'),
  })
  dialog.element.classList.add('oe-person-cropper', 'oe-plugin-surface')
  for (const control of dialog.element.querySelectorAll('button.oe-cropper-toolbar__btn')) {
    control.classList.add('oe-plugin-action', 'oe-action-btn--icon')
  }
  for (const [selector, icon] of [
    ['.oe-cropper-btn--cancel', CROP_CANCEL_ICON],
    ['.oe-cropper-btn--confirm', CROP_APPLY_ICON],
  ]) {
    const control = dialog.element.querySelector(selector)
    if (!control) continue
    const label = control.textContent
    control.classList.add('oe-plugin-action')
    setTrustedHtml(control, icon)
    control.querySelector('svg')?.setAttribute('aria-hidden', 'true')
    control.append(' ', label)
  }
  copyThemeProperties(wrapper, dialog.element, cropperThemeProperties)
  return dialog
}
