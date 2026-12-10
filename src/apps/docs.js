/** Documents rendered by Notepad, keyed in the translation catalogue. */
export function getDoc(docId, t) {
  const doc = t.xp?.docs?.[docId]
  if (!doc) {
    return { title: docId, content: '' }
  }
  return doc
}
