const tools = [
  {
    ...{
      id: 'har-envelope',
      desc: 'Summarize HAR requests by origin, response class and body size. Excludes query strings, headers and bodies.',
      input:
        '{"log":{"entries":[{"request":{"url":"https://example.org/x?id=4"},"response":{"status":200,"bodySize":12}}]}}',
      group: 'Data',
    },
    fn: (s) => {
      const g = new Map()
      for (const { request, response: r } of JSON.parse(s).log.entries) {
        const k =
            new URL(request.url).origin +
            ' ' +
            Math.floor(r.status / 100) +
            'xx',
          a = g.get(k) || [0, 0, 0]
        a[0]++
        if (r.bodySize >= 0) a[1] += r.bodySize
        else a[2]++
        g.set(k, a)
      }
      return [...g]
        .map(([k, [n, b, u]]) => k + ' ×' + n + '  ' + b + ' B  unknown ' + u)
        .join('\n')
    },
  },
]

import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
export { tools }
if (
  process.argv[1] &&
  pathToFileURL(process.argv[1]).href === import.meta.url
) {
  try {
    const args = process.argv.slice(2)
    if (args[0] === '--list' || args[0] === '--help') {
      console.log(tools.map((t) => t.id + '  ' + t.desc).join('\n'))
    } else {
      const names =
        tools.length === 1 ? [tools[0].id] : (args.shift() || '').split(',')
      const chain = names.map((n) => tools.find((t) => t.id === n))
      if (chain.includes(undefined) || args.length > 1)
        throw Error('Check arguments with --list')
      let text =
        args[0] === '--demo'
          ? chain[0].input
          : readFileSync(!args.length || args[0] === '-' ? 0 : args[0], 'utf8')
      for (const tool of chain) text = tool.fn(text.replaceAll('\r\n', '\n'))
      process.stdout.write(text + (text.endsWith('\n') || !text ? '' : '\n'))
    }
  } catch (e) {
    console.error(e.message)
    process.exitCode = 1
  }
}
