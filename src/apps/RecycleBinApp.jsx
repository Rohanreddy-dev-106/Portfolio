import { useState } from 'react'
import XpIcon from '../os/icons/XpIcon'
import MenuBar from '../os/MenuBar'
import { useLanguage } from '../i18n/LanguageContext'
import { useSettings } from '../os/SettingsContext'
import { useWindows } from '../os/WindowManager'
import { useDialogs } from '../os/Dialogs'
import { playSound } from '../os/audio'
import { EmptyState } from './shared'

export default function RecycleBinApp({ windowId }) {
  const { t } = useLanguage()
  const { recycleItems, emptyRecycle } = useSettings()
  const { openApp, closeWindow } = useWindows()
  const { confirm, showDialog } = useDialogs()
  const [selected, setSelected] = useState(null)
  const labels = t.xp?.recycle ?? {}
  const explorer = t.xp?.explorer ?? {}

  const emptyBin = async () => {
    if (recycleItems.length === 0) return
    const confirmed = await confirm({
      title: labels.emptyTitle ?? 'Confirm Delete',
      message: labels.emptyMessage ?? 'Are you sure you want to delete these items?',
      confirmLabel: labels.empty ?? 'Empty',
      cancelLabel: t.xp?.common?.cancel ?? 'Cancel',
      icon: 'warning',
    })
    if (!confirmed) return
    emptyRecycle()
    setSelected(null)
    playSound('recycle')
  }

  const restore = () => {
    showDialog({
      title: labels.restoreTitle ?? 'Restore item',
      icon: 'error',
      message:
        labels.restoreError ??
        'This item belongs to the previous version of the portfolio and has no original location to restore to.',
      buttons: [{ label: t.xp?.common?.ok ?? 'OK', value: true, default: true }],
    })
  }

  const openItem = (item) => {
    openApp('notepad', { docId: item.docId }, { instanceKey: item.docId })
  }

  const menus = [
    {
      label: t.xp?.menus?.file ?? 'File',
      items: [
        { label: labels.empty ?? 'Empty Recycle Bin', disabled: recycleItems.length === 0, onClick: emptyBin },
        { separator: true },
        { label: t.window?.close ?? 'Close', onClick: () => closeWindow(windowId) },
      ],
    },
    {
      label: t.xp?.menus?.edit ?? 'Edit',
      items: [{ label: labels.selectAll ?? 'Select All', disabled: recycleItems.length === 0, onClick: () => setSelected(recycleItems[0]?.id ?? null) }],
    },
    {
      label: t.xp?.menus?.view ?? 'View',
      items: [{ label: labels.refresh ?? 'Refresh', onClick: () => setSelected((current) => current) }],
    },
    {
      label: t.xp?.menus?.help ?? 'Help',
      items: [
        {
          label: labels.about ?? 'About Recycle Bin',
          onClick: () =>
            showDialog({
              title: labels.about ?? 'About Recycle Bin',
              icon: 'info',
              message: labels.aboutText ?? 'The Recycle Bin keeps deleted files from the previous portfolio design.',
              buttons: [{ label: t.xp?.common?.ok ?? 'OK', value: true, default: true }],
            }),
        },
      ],
    },
  ]

  return (
    <div className="app-explorer recycle-app">
      <MenuBar menus={menus} ariaLabel={labels.menuLabel ?? 'Recycle Bin menu'} />

      <div className="xp-toolbar">
        <button type="button" className="xp-tool-btn" onClick={emptyBin} disabled={recycleItems.length === 0}>
          <XpIcon name={recycleItems.length ? 'recycleFull' : 'recycleEmpty'} size={20} />
          <span>{labels.empty ?? 'Empty Recycle Bin'}</span>
        </button>
        <button type="button" className="xp-tool-btn" onClick={restore} disabled={!selected}>
          <XpIcon name="refresh" size={20} />
          <span>{labels.restore ?? 'Restore'}</span>
        </button>
      </div>

      <div className="xp-addressbar">
        <span className="xp-address-label">{explorer.address ?? 'Address'}</span>
        <div className="xp-address-field">
          <XpIcon name="recycleEmpty" size={16} />
          <span className="recycle-address">{labels.title ?? 'Recycle Bin'}</span>
        </div>
      </div>

      <div className="explorer-body">
        <aside className="xp-taskpane">
          <div className="xp-taskpane-group">
            <div className="xp-taskpane-title">
              <XpIcon name="recycleFull" size={16} /> {labels.tasks ?? 'Recycle Bin Tasks'}
            </div>
            <div className="xp-taskpane-body">
              <button type="button" className="xp-task-link" disabled={recycleItems.length === 0} onClick={emptyBin}>
                {labels.empty ?? 'Empty the Recycle Bin'}
              </button>
              <button type="button" className="xp-task-link" disabled={recycleItems.length === 0} onClick={restore}>
                {labels.restoreAll ?? 'Restore all items'}
              </button>
            </div>
          </div>
          <div className="xp-taskpane-group">
            <div className="xp-taskpane-title">
              <XpIcon name="computer" size={16} /> {explorer.otherPlaces ?? 'Other Places'}
            </div>
            <div className="xp-taskpane-body">
              <button type="button" className="xp-task-link" onClick={() => openApp('computer')}>
                {t.xp?.apps?.computer?.title ?? 'My Computer'}
              </button>
              <button type="button" className="xp-task-link" onClick={() => openApp('documents')}>
                {t.xp?.apps?.documents?.title ?? 'My Documents'}
              </button>
            </div>
          </div>
        </aside>

        <div className="recycle-content">
          {recycleItems.length === 0 ? (
            <EmptyState icon="recycleEmpty" title={labels.emptyState ?? 'The Recycle Bin is empty'}>
              {labels.emptyStateNote ?? 'Deleted items will appear here.'}
            </EmptyState>
          ) : (
            <div className="recycle-table" role="listbox" aria-label={labels.title ?? 'Recycle Bin'}>
              <div className="recycle-table-head" aria-hidden="true">
                <span>{labels.nameColumn ?? 'Name'}</span>
                <span>{labels.originColumn ?? 'Original Location'}</span>
                <span>{labels.typeColumn ?? 'Type'}</span>
              </div>
              {recycleItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={selected === item.id}
                  className={`recycle-row ${selected === item.id ? 'is-selected' : ''}`}
                  onClick={() => setSelected(item.id)}
                  onDoubleClick={() => openItem(item)}
                >
                  <span className="recycle-cell-name">
                    <XpIcon name="fileTxt" size={20} /> {item.name}
                  </span>
                  <span>{item.origin}</span>
                  <span>{item.type}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="xp-statusbar">
        <span className="xp-status-seg xp-status-seg-grow">
          {recycleItems.length}{' '}
          {recycleItems.length === 1 ? labels.item ?? 'item' : labels.items ?? 'items'}
        </span>
        <span className="xp-status-seg">
          {selected ? labels.selected ?? '1 item selected' : labels.noneSelected ?? 'No items selected'}
        </span>
      </div>
    </div>
  )
}
