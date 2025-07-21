import { SynthesisResult } from '@/lib/types'

export function synthesizeAIResponses(openaiResponse: string, claudeResponse: string): SynthesisResult {
  // If responses are very similar, just return one
  if (areSimilar(openaiResponse, claudeResponse)) {
    return {
      response: openaiResponse,
      openaiResponse,
      claudeResponse
    }
  }

  // Find key differences
  const disagreements = findDisagreements(openaiResponse, claudeResponse)

  // Create synthesized response
  const synthesizedResponse = `Based on the analysis:

${openaiResponse}

${disagreements.length > 0 ? `\n**Note:** The AI models had some differences in their responses:\n${disagreements.map(d => `- ${d}`).join('\n')}` : ''}`

  return {
    response: synthesizedResponse,
    disagreements: disagreements.length > 0 ? disagreements : undefined,
    openaiResponse,
    claudeResponse
  }
}

function areSimilar(text1: string, text2: string): boolean {
  // Simple similarity check - can be improved
  const words1 = text1.toLowerCase().split(/\s+/)
  const words2 = text2.toLowerCase().split(/\s+/)
  
  const commonWords = words1.filter(word => words2.includes(word))
  const similarity = commonWords.length / Math.max(words1.length, words2.length)
  
  return similarity > 0.8
}

function findDisagreements(text1: string, text2: string): string[] {
  const disagreements: string[] = []
  
  // Check for contradicting numbers or facts
  const numbers1 = text1.match(/\d+/g) || []
  const numbers2 = text2.match(/\d+/g) || []
  
  const numbers1Set = new Set(numbers1)
  const numbers2Set = new Set(numbers2)
  
  if (numbers1.length !== numbers2.length || !Array.from(numbers1Set).every(n => numbers2Set.has(n))) {
    disagreements.push('Different numerical values or statistics mentioned')
  }
  
  // Check for different recommendations
  const recommendations1 = text1.toLowerCase().includes('recommend') || text1.toLowerCase().includes('suggest')
  const recommendations2 = text2.toLowerCase().includes('recommend') || text2.toLowerCase().includes('suggest')
  
  if (recommendations1 && recommendations2 && !areSimilar(text1, text2)) {
    disagreements.push('Different recommendations or suggestions provided')
  }
  
  return disagreements
}