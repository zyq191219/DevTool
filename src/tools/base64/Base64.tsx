import { useState } from 'react'

type Mode = 'text' | 'image'

export default function Base64() {
  const [mode, setMode] = useState<Mode>('text')
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [imgSrc, setImgSrc] = useState('')

  function encode() {
    try {
      setOutput(btoa(unescape(encodeURIComponent(input))))
      setError('')
    } catch (e: any) {
      setError('编码失败: ' + e.message)
    }
  }

  function decode() {
    try {
      setOutput(decodeURIComponent(escape(atob(input))))
      setError('')
    } catch (e: any) {
      setError('解码失败，请确认输入是有效的 Base64')
    }
  }

  function handleImageFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result as string
      setImgSrc(result)
      setOutput(result)
    }
    reader.readAsDataURL(file)
  }

  function decodeImageBase64() {
    const src = input.startsWith('data:') ? input : `data:image/png;base64,${input}`
    setImgSrc(src)
  }

  return (
    <div className="p-6 h-full flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Base64 编解码</h2>
        <div className="flex rounded overflow-hidden border border-gray-300">
          {(['text', 'image'] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => { setMode(m); setInput(''); setOutput(''); setImgSrc(''); setError('') }}
              className={`px-4 py-1.5 text-sm transition-colors ${
                mode === m ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {m === 'text' ? '文本' : '图片'}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-2 rounded">
          {error}
        </div>
      )}

      {mode === 'text' ? (
        <>
          <div className="flex gap-2">
            <button onClick={encode} className="bg-indigo-600 text-white px-4 py-1.5 rounded text-sm hover:bg-indigo-700">编码</button>
            <button onClick={decode} className="bg-gray-600 text-white px-4 py-1.5 rounded text-sm hover:bg-gray-700">解码</button>
            {output && (
              <button
                onClick={() => navigator.clipboard.writeText(output)}
                className="ml-auto text-sm text-indigo-500 hover:text-indigo-700"
              >
                复制结果
              </button>
            )}
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4 min-h-0">
            <div className="flex flex-col gap-1">
              <label className="text-xs text-gray-500 font-medium">输入</label>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="输入文本或 Base64..."
                className="flex-1 border border-gray-300 rounded p-3 font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-300"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-gray-500 font-medium">结果</label>
              <textarea
                value={output}
                readOnly
                className="flex-1 border border-gray-200 rounded p-3 font-mono text-sm resize-none bg-gray-50"
              />
            </div>
          </div>
        </>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center gap-3">
              <p className="text-sm text-gray-500">上传图片转 Base64</p>
              <input type="file" accept="image/*" onChange={handleImageFile} className="text-sm" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs text-gray-500 font-medium">Base64 → 图片预览</label>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="粘贴 Base64 字符串..."
                className="h-24 border border-gray-300 rounded p-3 font-mono text-xs resize-none focus:outline-none focus:ring-2 focus:ring-indigo-300"
              />
              <button onClick={decodeImageBase64} className="bg-indigo-600 text-white px-4 py-1.5 rounded text-sm hover:bg-indigo-700 self-start">
                预览
              </button>
            </div>
          </div>
          {output && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <label className="text-xs text-gray-500 font-medium">Base64 结果</label>
                <button onClick={() => navigator.clipboard.writeText(output)} className="text-xs text-indigo-500 hover:text-indigo-700">复制</button>
              </div>
              <textarea
                value={output}
                readOnly
                className="h-24 border border-gray-200 rounded p-3 font-mono text-xs resize-none bg-gray-50"
              />
            </div>
          )}
          {imgSrc && (
            <div className="border border-gray-200 rounded-lg p-3 bg-gray-50">
              <img src={imgSrc} alt="preview" className="max-h-48 object-contain" />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
