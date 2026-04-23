import { useState } from 'react'

export default function JsonFormatter() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [indent, setIndent] = useState(2)

  function format() {
    try {
      const parsed = JSON.parse(input)
      setOutput(JSON.stringify(parsed, null, indent))
      setError('')
    } catch (e: any) {
      setError(e.message)
      setOutput('')
    }
  }

  function minify() {
    try {
      const parsed = JSON.parse(input)
      setOutput(JSON.stringify(parsed))
      setError('')
    } catch (e: any) {
      setError(e.message)
      setOutput('')
    }
  }

  function copyOutput() {
    if (output) navigator.clipboard.writeText(output)
  }

  return (
    <div className="p-6 h-full flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">JSON 格式化</h2>
        <div className="flex items-center gap-3">
          <label className="text-sm text-gray-500">缩进</label>
          <select
            value={indent}
            onChange={(e) => setIndent(Number(e.target.value))}
            className="border border-gray-300 rounded px-2 py-1 text-sm"
          >
            <option value={2}>2 空格</option>
            <option value={4}>4 空格</option>
            <option value={8}>8 空格</option>
          </select>
          <button
            onClick={format}
            className="bg-indigo-600 text-white px-4 py-1.5 rounded text-sm hover:bg-indigo-700 transition-colors"
          >
            美化
          </button>
          <button
            onClick={minify}
            className="bg-gray-600 text-white px-4 py-1.5 rounded text-sm hover:bg-gray-700 transition-colors"
          >
            压缩
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-2 rounded">
          {error}
        </div>
      )}

      <div className="flex-1 grid grid-cols-2 gap-4 min-h-0">
        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-500 font-medium">输入</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='粘贴 JSON 内容...'
            className="flex-1 border border-gray-300 rounded p-3 font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <label className="text-xs text-gray-500 font-medium">输出</label>
            {output && (
              <button
                onClick={copyOutput}
                className="text-xs text-indigo-500 hover:text-indigo-700"
              >
                复制
              </button>
            )}
          </div>
          <textarea
            value={output}
            readOnly
            className="flex-1 border border-gray-200 rounded p-3 font-mono text-sm resize-none bg-gray-50 focus:outline-none"
          />
        </div>
      </div>
    </div>
  )
}
