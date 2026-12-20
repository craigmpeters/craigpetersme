// Mermaid configuration is shared. Keep each initialise/render pair together
// when several figures render at once or the reader changes colour mode.
let pending = Promise.resolve()
let serial = 0

const roles = {
  external: ['#f1f5f9', '#334155'],
  application: ['#dbeafe', '#1e3a5f'],
  database: ['#dcfce7', '#14532d'],
  security: ['#fee2e2', '#7f1d1d'],
  infrastructure: ['#ede9fe', '#4c1d95'],
  messaging: ['#fef3c7', '#78350f'],
}

export function renderDiagram(source: string, dark: boolean) {
  const result = pending.then(async () => {
    const { default: mermaid } = await import('mermaid')
    const ink = dark ? '#f8fafc' : '#111827'
    const line = dark ? '#cbd5e1' : '#475569'
    const paper = dark ? '#1f2937' : '#ffffff'
    const fill = roles.application[Number(dark)]
    const neutral = roles.external[Number(dark)]
    mermaid.initialize({
      startOnLoad: false, securityLevel: 'strict', suppressErrorRendering: true,
      theme: 'base', htmlLabels: false, fontFamily: 'Lexend, sans-serif',
      themeVariables: {
        darkMode: dark, background: paper, textColor: ink,
        primaryColor: fill, primaryTextColor: ink, primaryBorderColor: line,
        secondaryColor: neutral, tertiaryColor: neutral, lineColor: line,
        edgeLabelBackground: paper, clusterBkg: neutral, clusterBorder: line,
        actorBkg: fill, actorTextColor: ink, actorBorder: line,
        actorLineColor: line, signalColor: line, signalTextColor: ink,
      },
    })
    const styles = Object.entries(roles).map(([role, colours]) =>
      `classDef ${role} fill:${colours[Number(dark)]},stroke:${line},color:${ink}`)
    const graph = /^(flowchart|graph)\s/.test(source) ? [source, ...styles].join('\n') : source
    const { svg } = await mermaid.render(`blog-diagram-${++serial}`, graph)
    // Use an image context so SVG markup never becomes part of the article DOM.
    const box = new DOMParser().parseFromString(svg, 'image/svg+xml').documentElement
    if (box.localName !== 'svg') throw new Error('Invalid Mermaid SVG')
    const width = Number(box.getAttribute('viewBox')?.split(/\s+/)[2])
    return {
      url: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg),
      // Prevent a two-node graph filling an entire desktop article.
      maxWidth: width > 0 ? Math.ceil(width * 1.3) + 'px' : '100%',
    }
  })
  pending = result.then(() => {}, () => {})
  return result
}
