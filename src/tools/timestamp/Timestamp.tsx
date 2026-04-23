import { useState } from 'react'

const TIMEZONES = [
  { label: '本地时间', value: 'local' },
  { label: 'UTC', value: 'UTC' },
  { label: 'Asia/Shanghai (CST)', value: 'Asia/Shanghai' },
  { label: 'America/New_York (EST)', value: 'America/New_York' },
  { label: 'Europe/London (GMT)', value: 'Europe/London' },
  { label: 'Asia/Tokyo (JST)', value: 'Asia/Tokyo' },
]

function formatDate(ts: number, tz: string): string {
  const date = new Date(ts * 1000)
  if (tz === 'local') return date.toLocaleString()
  return date.toLocaleString('zh-CN', { timeZone: tz })
}

export default function Timestamp() {
  const [tsInput, setTsInput] = useState('')
  const [dateInput, setDateInput] = useState('')
  const [tz, setTz] = useState('Asia/Shanghai')
  const [tsResult, setTsResult] = useState<number | null>(null)
  const [dateResult, setDateResult] = useState('')

  const now = Math.floor(Date.now() / 1000)

  function convertTs() {
    const ts = Number(tsInput)
    if (isNaN(ts)) return
    // auto-detect ms vs s
    const sec = ts > 1e10 ? Math.floor(ts / 1000) : ts
    setDateResult(formatDate(sec, tz))
  }

  function convertDate() {
    const d = new Date(dateInput)
    if (isNaN(d.getTime())) return
    setTsResult(Math.floor(d.getTime() / 1000))
  }

  function useNow() {
    setTsInput(String(now))
    setDateResult(formatDate(now, tz))
  }

  return (
    <div className="p-6 h-full flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">时间戳转换</h2>
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-500">时区</label>
          <select
            value={tz}
            onChange={(e) => setTz(e.target.value)}
            className="border border-gray-300 rounded px-2 py-1 text-sm"
          >
            {TIMEZONES.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-indigo-50 border border-indigo-100 rounded-lg px-5 py-3 flex items-center justify-between">
        <div>
          <div className="text-xs text-indigo-400 mb-0.5">当前时间戳</div>
          <div className="font-mono text-2xl font-bold text-indigo-700">{now}</div>
        </div>
        <button
          onClick={useNow}
          className="text-sm text-indigo-600 hover:text-indigo-800 border border-indigo-300 px-3 py-1.5 rounded"
        >
          使用当前时间
        </button>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-5 flex flex-col gap-3">
          <h3 className="font-medium text-gray-700">时间戳 → 日期</h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={tsInput}
              onChange={(e) => setTsInput(e.target.value)}
              placeholder="输入时间戳（秒或毫秒）"
              className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
            <button
              onClick={convertTs}
              className="bg-indigo-600 text-white px-4 py-2 rounded text-sm hover:bg-indigo-700"
            >
              转换
            </button>
          </div>
          {dateResult && (
            <div className="bg-gray-50 rounded px-3 py-2 font-mono text-sm text-gray-800">
              {dateResult}
            </div>
          )}
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-5 flex flex-col gap-3">
          <h3 className="font-medium text-gray-700">日期 → 时间戳</h3>
          <div className="flex gap-2">
            <input
              type="datetime-local"
              value={dateInput}
              onChange={(e) => setDateInput(e.target.value)}
              className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
            <button
              onClick={convertDate}
              className="bg-indigo-600 text-white px-4 py-2 rounded text-sm hover:bg-indigo-700"
            >
              转换
            </button>
          </div>
          {tsResult !== null && (
            <div className="bg-gray-50 rounded px-3 py-2 font-mono text-sm text-gray-800 flex items-center justify-between">
              <span>{tsResult}</span>
              <button
                onClick={() => navigator.clipboard.writeText(String(tsResult))}
                className="text-xs text-indigo-500 hover:text-indigo-700"
              >
                复制
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
