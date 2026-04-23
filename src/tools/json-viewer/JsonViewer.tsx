import { useState } from 'react'

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue }

function JsonNode({ data, depth = 0 }: { data: JsonValue; depth?: number }) {
  const [collapsed, setCollapsed] = useState(depth > 2)

  if (data === null) return <span className="text-gray-400">null</span>
  if (typeof data === 'boolean') return <span className="text-purple-600">{String(data)}</span>
  if (typeof data === 'number') return <span className="text-blue-600">{data}</span>
  if (typeof data === 'string') return <span className="text-green-700">"{data}"</span>

  const isArray = Array.isArray(data)
  const entries = isArray
    ? (data as JsonValue[]).map((v, i) => [String(i), v] as [string, JsonValue])
    : Object.entries(data as { [key: string]: JsonValue })

  const open = isArray ? '[' : '{'
  const close = isArray ? ']' : '}'

  if (entries.length === 0) return <span className="text-gray-500">{open}{close}</span>

  return (
    <span>
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="text-gray-400 hover:text-gray-700 font-mono mr-0.5 select-none"
      >
        {collapsed ? '▶' : '▼'}
      </button>
      <span className="text-gray-700">{open}</span>
      {collapsed ? (
        <button
          onClick={() => setCollapsed(false)}
          className="text-gray-400 hover:text-gray-600 text-xs mx-1"
        >
          {entries.length} {isArray ? 'items' : 'keys'}
        </button>
      ) : (
        <div className="ml-5 border-l border-gray-200 pl-3">
          {entries.map(([key, val], i) => (
            <div key={key} className="my-0.5">
              {!isArray && (
                <span className="text-red-600 font-medium">"{key}"</span>
              )}
              {!isArray && <span className="text-gray-500">: </span>}
              <JsonNode data={val} depth={depth + 1} />
              {i < entries.length - 1 && <span className="text-gray-400">,</span>}
            </div>
          ))}
        </div>
      )}
      <span className="text-gray-700">{close}</span>
    </span>
  )
}

export default function JsonViewer() {
  const [input, setInput] = useState('')
  const [parsed, setParsed] = useState<JsonValue | null>(null)
  const [error, setError] = useState('')

  function parse() {
    try {
      setParsed(JSON.parse(input))
      setError('')
    } catch (e: any) {
      setError(e.message)
      setParsed(null)
    }
  }

  return (
    <div className="p-6 h-full flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">JSON 视图</h2>
        <button
          onClick={parse}
          className="bg-indigo-600 text-white px-4 py-1.5 rounded text-sm hover:bg-indigo-700 transition-colors"
        >
          解析
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-2 rounded">
          {error}
        </div>
      )}

      <div className="flex-1 grid grid-cols-2 gap-4 min-h-0">
        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-500 font-medium">输入 JSON</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='粘贴 JSON 内容...'
            className="flex-1 border border-gray-300 rounded p-3 font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-500 font-medium">树形视图</label>
          <div className="flex-1 border border-gray-200 rounded p-3 font-mono text-sm overflow-auto bg-gray-50">
            {parsed !== null ? (
              <JsonNode data={parsed} />
            ) : (
              <span className="text-gray-400">解析结果将在这里显示...</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
