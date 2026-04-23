import { useState, useCallback } from 'react'

const CHARS = {
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lower: 'abcdefghijklmnopqrstuvwxyz',
  digits: '0123456789',
  symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
}

function generatePassword(length: number, opts: Record<string, boolean>): string {
  let pool = ''
  if (opts.upper) pool += CHARS.upper
  if (opts.lower) pool += CHARS.lower
  if (opts.digits) pool += CHARS.digits
  if (opts.symbols) pool += CHARS.symbols
  if (!pool) return ''

  const arr = new Uint32Array(length)
  crypto.getRandomValues(arr)
  return Array.from(arr).map((n) => pool[n % pool.length]).join('')
}

function strengthLabel(pwd: string): { label: string; color: string } {
  if (!pwd) return { label: '', color: '' }
  const score =
    (pwd.length >= 12 ? 1 : 0) +
    (/[A-Z]/.test(pwd) ? 1 : 0) +
    (/[a-z]/.test(pwd) ? 1 : 0) +
    (/\d/.test(pwd) ? 1 : 0) +
    (/[^A-Za-z0-9]/.test(pwd) ? 1 : 0)
  if (score <= 2) return { label: '弱', color: 'text-red-500' }
  if (score <= 3) return { label: '中', color: 'text-yellow-500' }
  return { label: '强', color: 'text-green-600' }
}

export default function PasswordGen() {
  const [length, setLength] = useState(16)
  const [opts, setOpts] = useState({ upper: true, lower: true, digits: true, symbols: false })
  const [passwords, setPasswords] = useState<string[]>([])
  const [count, setCount] = useState(5)
  const [copied, setCopied] = useState<number | null>(null)

  const generate = useCallback(() => {
    setPasswords(Array.from({ length: count }, () => generatePassword(length, opts)))
  }, [length, opts, count])

  function copy(pwd: string, idx: number) {
    navigator.clipboard.writeText(pwd)
    setCopied(idx)
    setTimeout(() => setCopied(null), 1500)
  }

  const toggle = (key: string) => setOpts((o) => ({ ...o, [key]: !o[key as keyof typeof o] }))

  return (
    <div className="p-6 h-full flex flex-col gap-5">
      <h2 className="text-xl font-semibold">密码生成器</h2>

      <div className="bg-white border border-gray-200 rounded-lg p-5 flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <label className="text-sm text-gray-600 w-16">长度: {length}</label>
          <input
            type="range"
            min={6}
            max={64}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="flex-1"
          />
          <input
            type="number"
            min={6}
            max={64}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-16 border border-gray-300 rounded px-2 py-1 text-sm text-center"
          />
        </div>

        <div className="flex flex-wrap gap-4">
          {[
            { key: 'upper', label: '大写字母 A-Z' },
            { key: 'lower', label: '小写字母 a-z' },
            { key: 'digits', label: '数字 0-9' },
            { key: 'symbols', label: '特殊符号 !@#...' },
          ].map(({ key, label }) => (
            <label key={key} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={opts[key as keyof typeof opts]}
                onChange={() => toggle(key)}
                className="accent-indigo-600"
              />
              {label}
            </label>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <label className="text-sm text-gray-600">生成数量</label>
          <input
            type="number"
            min={1}
            max={20}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-16 border border-gray-300 rounded px-2 py-1 text-sm text-center"
          />
          <button
            onClick={generate}
            className="bg-indigo-600 text-white px-5 py-2 rounded text-sm hover:bg-indigo-700 transition-colors"
          >
            生成
          </button>
        </div>
      </div>

      {passwords.length > 0 && (
        <div className="flex flex-col gap-2">
          {passwords.map((pwd, i) => {
            const { label, color } = strengthLabel(pwd)
            return (
              <div
                key={i}
                className="flex items-center justify-between bg-white border border-gray-200 rounded-lg px-4 py-3"
              >
                <span className="font-mono text-sm tracking-wider">{pwd}</span>
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-medium ${color}`}>{label}</span>
                  <button
                    onClick={() => copy(pwd, i)}
                    className="text-xs text-indigo-500 hover:text-indigo-700 border border-indigo-200 px-2 py-1 rounded"
                  >
                    {copied === i ? '已复制' : '复制'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
