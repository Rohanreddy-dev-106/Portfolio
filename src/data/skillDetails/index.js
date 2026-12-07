import { programming } from './programming'
import { dataAnalysis } from './dataAnalysis'
import { machineLearning } from './machineLearning'
import { deepLearning } from './deepLearning'
import { aiLlm } from './aiLlm'
import { tools } from './tools'

/** All skill write-ups, keyed by SKILL_CATEGORIES key, then skill name. */
export const SKILL_DETAILS = {
  programming,
  dataAnalysis,
  machineLearning,
  deepLearning,
  aiLlm,
  tools,
}

/** Plain-text rendering for copy/print actions in the Notepad window. */
export function skillToPlainText(skill, detail, headings) {
  const lines = [skill.toUpperCase(), detail.subtitle, '']
  detail.paragraphs.forEach((paragraph, index) => {
    lines.push(`${index + 1}. ${headings[index] ?? ''}`)
    lines.push(paragraph, '')
  })
  return lines.join('\n').trim()
}
