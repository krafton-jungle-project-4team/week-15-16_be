export function parseTagNames(tagText: string) {
  return tagText
    .split(',')
    .map((tagName) => tagName.trim())
    .filter(Boolean)
}
