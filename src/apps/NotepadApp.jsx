import { useEffect, useRef, useState } from 'react'
import MenuBar from '../os/MenuBar'
import { useLanguage } from '../i18n/LanguageContext'
import { useWindows } from '../os/WindowManager'
import { useDialogs } from '../os/Dialogs'
import { copyText, useWindowTitle } from './shared'
import { getDoc } from './docs'

export default function NotepadApp({ windowId, docId = 'welcome' }) {
  const { t } = useLanguage()
  const { closeWindow } = useWindows()
  const { showDialog } = useDialogs()
  const labels = t.xp?.notepad ?? {}
  const doc = getDoc(docId, t)
  useWindowTitle(windowId, `${doc.title} - Notepad`)

  const [text, setText] = useState(doc.content)
  const [wordWrap, setWordWrap] = useState(true)
  const [zoom, setZoom] = useState(12)
  const [statusBar, setStatusBar] = useState(true)
  const [caret, setCaret] = useState({ line: 1, column: 1 })
  const [saved, setSaved] = useState('')
  const areaRef = useRef(null)

  useEffect(() => {
    setText(doc.content)
    setCaret({ line: 1, column: 1 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [docId, t])

  const updateCaret = () => {
    const node = areaRef.current
    if (!node) return
    const before = text.slice(0, node.selectionStart)
    const lines = before.split('\n')
    setCaret({ line: lines.length, column: lines[lines.length - 1].length + 1 })
  }

  const flashSaved = (message) => {
    setSaved(message)
    window.setTimeout(() => setSaved(''), 2200)
  }

  const download = () => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = doc.title.endsWith('.txt') ? doc.title : `${doc.title}.txt`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
    flashSaved(labels.saved ?? 'File saved.')
  }

  const print = () => {
    const win = window.open('', '_blank', 'width=720,height=900')
    if (!win) return
    win.document.write(
      `<!doctype html><html><head><title>${doc.title} - Notepad</title>` +
        `<style>body{font-family:"Lucida Console",Consolas,monospace;font-size:12px;white-space:pre-wrap;max-width:90ch;margin:30px auto;padding:0 18px;line-height:1.5}</style>` +
        `</head><body>${text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</body></html>`
    )
    win.document.close()
    win.focus()
    win.print()
  }

  const menus = [
    {
      label: t.xp?.menus?.file ?? 'File',
      items: [
        {
          label: labels.new ?? 'New',
          onClick: () => {
            setText('')
            areaRef.current?.focus()
          },
        },
        { label: labels.saveAs ?? 'Save As…', onClick: download },
        { separator: true },
        { label: labels.print ?? 'Print…', onClick: print },
        { separator: true },
        { label: t.window?.close ?? 'Close', onClick: () => closeWindow(windowId) },
      ],
    },
    {
      label: t.xp?.menus?.edit ?? 'Edit',
      items: [
        {
          label: labels.copyAll ?? 'Copy all',
          onClick: async () => {
            const ok = await copyText(text)
            flashSaved(ok ? labels.copied ?? 'Copied!' : labels.copyFailed ?? 'Copy failed')
          },
        },
        {
          label: labels.selectAll ?? 'Select all',
          onClick: () => areaRef.current?.select(),
        },
        { separator: true },
        { label: labels.clear ?? 'Clear', onClick: () => setText('') },
      ],
    },
    {
      label: t.xp?.menus?.format ?? 'Format',
      items: [
        { label: labels.wordWrap ?? 'Word wrap', checked: wordWrap, onClick: () => setWordWrap((current) => !current) },
      ],
    },
    {
      label: t.xp?.menus?.view ?? 'View',
      items: [
        { label: labels.zoomIn ?? 'Zoom in', onClick: () => setZoom((current) => Math.min(24, current + 2)) },
        { label: labels.zoomOut ?? 'Zoom out', onClick: () => setZoom((current) => Math.max(9, current - 2)) },
        { label: labels.zoomReset ?? 'Reset zoom', onClick: () => setZoom(12) },
        { separator: true },
        { label: labels.statusBar ?? 'Status bar', checked: statusBar, onClick: () => setStatusBar((current) => !current) },
      ],
    },
    {
      label: t.xp?.menus?.help ?? 'Help',
      items: [
        {
          label: labels.aboutFile ?? 'About this file',
          onClick: () =>
            showDialog({
              title: labels.aboutFile ?? 'About this file',
              icon: 'notepad',
              message: labels.aboutText ?? 'A document from the Rohan XP portfolio.',
              buttons: [{ label: t.xp?.common?.ok ?? 'OK', value: true, default: true }],
            }),
        },
      ],
    },
  ]

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0

  return (
    <div className="notepad-app">
      <MenuBar menus={menus} ariaLabel={labels.menuLabel ?? 'Notepad menu'} />
      <textarea
        ref={areaRef}
        className={`notepad-area ${wordWrap ? 'is-wrapped' : ''}`}
        value={text}
        onChange={(event) => {
          setText(event.target.value)
          updateCaret()
        }}
        onSelect={updateCaret}
        onKeyUp={updateCaret}
        onClick={updateCaret}
        style={{ fontSize: zoom }}
        aria-label={doc.title}
        spellCheck="false"
      />
      {statusBar && (
        <div className="xp-statusbar">
          <span className="xp-status-seg xp-status-seg-grow">
            {labels.line ?? 'Ln'} {caret.line}, {labels.column ?? 'Col'} {caret.column}
          </span>
          <span className="xp-status-seg">{wordCount} {t.skills.notepad.words}</span>
          <span className="xp-status-seg">{saved || 'UTF-8'}</span>
        </div>
      )}
    </div>
  )
}
