import { useState } from 'react'
import XpIcon from '../os/icons/XpIcon'
import MenuBar from '../os/MenuBar'
import { useLanguage } from '../i18n/LanguageContext'
import { useWindows } from '../os/WindowManager'
import { useSettings } from '../os/SettingsContext'
import { APPS, getAppTitle } from '../os/appRegistry'

export default function FolderHubApp({ windowId, kind = 'computer' }) {
  const { t } = useLanguage()
  const { openApp, closeWindow } = useWindows()
  const { recycleItems } = useSettings()
  const [view, setView] = useState('root')
  const [selected, setSelected] = useState(null)
  const [viewMode, setViewMode] = useState('grid')
  const [taskPane, setTaskPane] = useState(true)
  const labels = t.xp?.folderHub ?? {}
  const explorer = t.xp?.explorer ?? {}

  const isComputer = kind === 'computer'
  const appTitle = getAppTitle(t, isComputer ? 'computer' : 'documents')
  const address =
    isComputer && view === 'drive' ? `${appTitle}\\${labels.localDisk ?? 'Local Disk (C:)'}` : appTitle

  const item = (app, icon, label) => ({
    id: app,
    app,
    icon: icon ?? APPS[app]?.icon ?? 'folder',
    label: label ?? getAppTitle(t, app),
  })

  const documentsItem = item('documents', 'documents')
  const picturesItem = item('pictures', 'pictures')
  const recycleItem = item(
    'recycle',
    recycleItems.length ? 'recycleFull' : 'recycleEmpty',
    getAppTitle(t, 'recycle')
  )

  const groups =
    isComputer && view === 'root'
      ? [
          {
            id: 'files',
            title: labels.storedOnComputer ?? 'Files Stored on This Computer',
            items: [documentsItem, picturesItem],
          },
          {
            id: 'drives',
            title: labels.hardDrives ?? 'Hard Disk Drives',
            items: [
              {
                id: 'drive-c',
                icon: 'drive',
                label: labels.localDisk ?? 'Local Disk (C:)',
                onOpen: () => setView('drive'),
              },
            ],
          },
          {
            id: 'other',
            title: labels.other ?? 'Other',
            items: [recycleItem, item('settings', 'settings'), item('search', 'search'), item('help', 'help')],
          },
        ]
      : isComputer
        ? [
            {
              id: 'drive-contents',
              title: `${labels.localDisk ?? 'Local Disk (C:)'}${labels.driveContentsSuffix ?? ' contents'}`,
              items: [
                item('projects'),
                documentsItem,
                item('resume'),
                item('about'),
                item('skills'),
                item('ie'),
                item('experience'),
                item('contact'),
                item('settings'),
              ],
            },
          ]
        : [
            {
              id: 'documents',
              title: labels.filesFolders ?? 'Files and Folders',
              items: [
                item('projects'),
                item('resume'),
                item('about'),
                item('experience'),
                item('ie'),
                item('pictures'),
                item('contact'),
              ],
            },
          ]

  const openItem = (entry) => {
    if (entry.onOpen) entry.onOpen()
    else openApp(entry.app)
  }

  const menus = [
    {
      label: t.xp?.menus?.file ?? 'File',
      items: [{ label: t.window?.close ?? 'Close', onClick: () => closeWindow(windowId) }],
    },
    {
      label: t.xp?.menus?.view ?? 'View',
      items: [
        { label: labels.largeIcons ?? 'Large Icons', checked: viewMode === 'grid', onClick: () => setViewMode('grid') },
        { label: labels.listView ?? 'List', checked: viewMode === 'list', onClick: () => setViewMode('list') },
        { separator: true },
        { label: explorer.refresh ?? 'Refresh', onClick: () => setSelected((current) => current) },
      ],
    },
    {
      label: t.xp?.menus?.tools ?? 'Tools',
      items: [
        { label: labels.systemInfo ?? 'System information', onClick: () => openApp('about') },
        { label: labels.folderOptions ?? 'Folder options', onClick: () => openApp('settings') },
      ],
    },
    {
      label: t.xp?.menus?.help ?? 'Help',
      items: [
        {
          label: `${appTitle} …`,
          onClick: () => openApp('help'),
        },
      ],
    },
  ]

  return (
    <div className="app-explorer folder-hub">
      <MenuBar menus={menus} ariaLabel={`${appTitle} menu`} />

      <div className="xp-toolbar">
        <button type="button" className="xp-tool-btn" onClick={() => setView('root')} disabled={view === 'root'}>
          <XpIcon name="back" size={20} />
          <span>{explorer.back ?? 'Back'}</span>
        </button>
        <button type="button" className="xp-tool-btn" onClick={() => setView('root')} disabled={view === 'root'}>
          <XpIcon name="up" size={20} />
          <span>{explorer.up ?? 'Up'}</span>
        </button>
        <span className="xp-tool-sep" />
        <button type="button" className="xp-tool-btn" onClick={() => openApp('search')}>
          <XpIcon name="search" size={20} />
          <span>{explorer.search ?? 'Search'}</span>
        </button>
        <button type="button" className="xp-tool-btn" aria-pressed={taskPane} onClick={() => setTaskPane((current) => !current)}>
          <XpIcon name="folders" size={20} />
          <span>{explorer.folders ?? 'Folders'}</span>
        </button>
        <button
          type="button"
          className="xp-tool-btn"
          onClick={() => setViewMode((current) => (current === 'grid' ? 'list' : 'grid'))}
        >
          <XpIcon name={viewMode === 'grid' ? 'list' : 'views'} size={20} />
          <span>{viewMode === 'grid' ? labels.listView ?? 'List' : labels.largeIcons ?? 'Large Icons'}</span>
        </button>
      </div>

      <div className="xp-addressbar">
        <span className="xp-address-label">{explorer.address ?? 'Address'}</span>
        <div className="xp-address-field">
          <XpIcon name={isComputer ? 'computer' : 'documents'} size={16} />
          <span className="folder-hub-address">{address}</span>
        </div>
      </div>

      <div className="explorer-body">
        {taskPane && (
          <aside className="xp-taskpane">
            <div className="xp-taskpane-group">
              <div className="xp-taskpane-title">
                <XpIcon name={isComputer ? 'computer' : 'documents'} size={16} />{' '}
                {isComputer ? labels.systemTasks ?? 'System Tasks' : labels.fileTasks ?? 'File and Folder Tasks'}
              </div>
              <div className="xp-taskpane-body">
                {isComputer ? (
                  <>
                    <button type="button" className="xp-task-link" onClick={() => openApp('about')}>
                      {labels.systemInfo ?? 'View system information'}
                    </button>
                    <button type="button" className="xp-task-link" onClick={() => openApp('skills')}>
                      {labels.programs ?? 'Add or remove programs'}
                    </button>
                    <button type="button" className="xp-task-link" onClick={() => openApp('settings')}>
                      {labels.changeSetting ?? 'Change a setting'}
                    </button>
                  </>
                ) : (
                  <>
                    <button type="button" className="xp-task-link" onClick={() => openApp('projects')}>
                      {getAppTitle(t, 'projects')}
                    </button>
                    <button type="button" className="xp-task-link" onClick={() => openApp('resume')}>
                      {getAppTitle(t, 'resume')}
                    </button>
                    <button type="button" className="xp-task-link" onClick={() => openApp('contact')}>
                      {getAppTitle(t, 'contact')}
                    </button>
                  </>
                )}
              </div>
            </div>
            <div className="xp-taskpane-group">
              <div className="xp-taskpane-title">
                <XpIcon name="folder" size={16} /> {explorer.otherPlaces ?? 'Other Places'}
              </div>
              <div className="xp-taskpane-body">
                <button type="button" className="xp-task-link" onClick={() => openApp('computer')}>
                  {getAppTitle(t, 'computer')}
                </button>
                <button type="button" className="xp-task-link" onClick={() => openApp('documents')}>
                  {getAppTitle(t, 'documents')}
                </button>
                <button type="button" className="xp-task-link" onClick={() => openApp('pictures')}>
                  {getAppTitle(t, 'pictures')}
                </button>
                <button type="button" className="xp-task-link" onClick={() => openApp('recycle')}>
                  {getAppTitle(t, 'recycle')}
                </button>
              </div>
            </div>
          </aside>
        )}

        <div className={`explorer-content ${viewMode === 'list' ? 'is-list' : 'is-grid'} folder-hub-content`} role="listbox" aria-label={address}>
          {groups.map((group) => (
            <section className="folder-hub-group" key={group.id}>
              <h2 className="folder-hub-group-title">{group.title}</h2>
              <div className="folder-hub-items">
                {group.items.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    role="option"
                    aria-selected={selected === entry.id}
                    className={`explorer-item folder-hub-item ${selected === entry.id ? 'is-selected' : ''}`}
                    onClick={() => setSelected(entry.id)}
                    onDoubleClick={() => openItem(entry)}
                    onPointerUp={(event) => {
                      if (event.pointerType === 'touch' && selected === entry.id) openItem(entry)
                    }}
                  >
                    <XpIcon name={entry.icon} size={viewMode === 'grid' ? 40 : 20} />
                    <span className="explorer-item-main">
                      <span className="explorer-item-name">{entry.label}</span>
                    </span>
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <div className="xp-statusbar">
        <span className="xp-status-seg xp-status-seg-grow">
          {groups.reduce((total, group) => total + group.items.length, 0)}{' '}
          {(t.xp?.explorer?.objects ?? '{count} objects').replace('{count}', '').trim()}
        </span>
        <span className="xp-status-seg">{address}</span>
      </div>
    </div>
  )
}
