import { useState, useMemo, useCallback } from 'react';
import { Header } from './components/Header';
import { convert, parseUrl } from './lib/encoder';
import type { ConversionDirection, EncodeType } from './lib/encoder';

function App() {
  const [input, setInput] = useState('https://example.com/search?q=你好世界&lang=zh-CN&page=1');
  const [direction, setDirection] = useState<ConversionDirection>('encode');
  const [encodeType, setEncodeType] = useState<EncodeType>('component');
  const [error, setError] = useState<string | null>(null);

  const output = useMemo(() => {
    if (!input.trim()) { setError(null); return ''; }
    try {
      const result = convert(input, direction, encodeType);
      setError(null);
      return result;
    } catch (e) {
      setError(e instanceof Error ? e.message : '转换失败');
      return '';
    }
  }, [input, direction, encodeType]);

  const parsedUrl = useMemo(() => parseUrl(input), [input]);

  const handleClear = useCallback(() => { setInput(''); setError(null); }, []);

  const handleCopy = useCallback(async (text: string) => {
    try { await navigator.clipboard.writeText(text); } catch {}
  }, []);

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent mb-3">
            URL 编码/解码
          </h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto">
            在线 URL 编码/解码工具，支持 URL 结构解析
          </p>
        </div>

        {/* Toolbar */}
        <div className="glass-card p-4 sm:p-6 mb-6 animate-fade-in">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs text-dark-500">操作:</span>
              <div className="flex rounded-lg overflow-hidden border border-dark-200 dark:border-dark-700">
                <button onClick={() => setDirection('encode')}
                  className={`px-4 py-2 text-sm transition-all ${direction === 'encode' ? 'bg-primary-500 text-white' : 'bg-dark-50 dark:bg-dark-900 text-dark-600 dark:text-dark-300'}`}>
                  编码
                </button>
                <button onClick={() => setDirection('decode')}
                  className={`px-4 py-2 text-sm transition-all ${direction === 'decode' ? 'bg-primary-500 text-white' : 'bg-dark-50 dark:bg-dark-900 text-dark-600 dark:text-dark-300'}`}>
                  解码
                </button>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-dark-500">类型:</span>
              <div className="flex rounded-lg overflow-hidden border border-dark-200 dark:border-dark-700">
                <button onClick={() => setEncodeType('component')}
                  className={`px-3 py-2 text-xs transition-all ${encodeType === 'component' ? 'bg-accent-500 text-white' : 'bg-dark-50 dark:bg-dark-900 text-dark-600 dark:text-dark-300'}`}>
                  encodeURIComponent
                </button>
                <button onClick={() => setEncodeType('uri')}
                  className={`px-3 py-2 text-xs transition-all ${encodeType === 'uri' ? 'bg-accent-500 text-white' : 'bg-dark-50 dark:bg-dark-900 text-dark-600 dark:text-dark-300'}`}>
                  encodeURI
                </button>
              </div>
            </div>
            <div className="flex-1" />
            {input && (
              <button onClick={handleClear}
                className="px-3 py-2 text-xs rounded-lg bg-dark-100 dark:bg-dark-800 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">
                清空
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="glass-card p-4 sm:p-6 animate-fade-in">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-dark-600 dark:text-dark-300">
                {direction === 'encode' ? '原始文本' : '编码文本'}
              </h3>
              {input && <button onClick={() => handleCopy(input)} className="px-2 py-1 text-xs rounded bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 hover:bg-primary-100 transition-colors">复制</button>}
            </div>
            <textarea value={input} onChange={(e) => setInput(e.target.value)}
              placeholder={direction === 'encode' ? '在此输入要编码的文本...' : '在此输入要解码的文本...'}
              className={`w-full min-h-[200px] p-4 rounded-lg bg-dark-50 dark:bg-dark-900 border ${error ? 'border-red-300 dark:border-red-700' : 'border-dark-200 dark:border-dark-700 focus:border-primary-500'} focus:ring-2 focus:ring-primary-500/20 outline-none resize-y font-mono text-sm leading-relaxed text-dark-800 dark:text-dark-200 transition-all`}
              spellCheck={false} />
            {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
          </div>

          <div className="glass-card p-4 sm:p-6 animate-fade-in">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-dark-600 dark:text-dark-300">
                {direction === 'encode' ? '编码结果' : '解码结果'}
              </h3>
              {output && <button onClick={() => handleCopy(output)} className="px-2 py-1 text-xs rounded bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 hover:bg-primary-100 transition-colors">复制</button>}
            </div>
            <div className="min-h-[200px] rounded-lg bg-dark-900 dark:bg-dark-950 border border-dark-700 dark:border-dark-800 overflow-auto">
              {output ? (
                <pre className="p-4 text-sm font-mono text-dark-200 whitespace-pre-wrap break-all">{output}</pre>
              ) : (
                <div className="flex items-center justify-center h-full text-dark-500"><p className="text-sm">结果将在此显示</p></div>
              )}
            </div>
          </div>
        </div>

        {/* URL Parser */}
        {parsedUrl && (
          <div className="glass-card p-4 sm:p-6 mb-8 animate-fade-in">
            <h2 className="text-sm font-medium text-dark-600 dark:text-dark-300 mb-4">URL 解析结果</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { label: '协议', value: parsedUrl.protocol },
                { label: '主机名', value: parsedUrl.hostname },
                { label: '端口', value: parsedUrl.port || '(默认)' },
                { label: '路径', value: parsedUrl.pathname },
                { label: '查询字符串', value: parsedUrl.search || '(无)' },
                { label: '锚点', value: parsedUrl.hash || '(无)' },
              ].map((item) => (
                <div key={item.label}>
                  <label className="text-xs text-dark-400 dark:text-dark-500">{item.label}</label>
                  <p className="font-mono text-sm text-dark-800 dark:text-dark-200 break-all">{item.value}</p>
                </div>
              ))}
            </div>
            {parsedUrl.params.length > 0 && (
              <div className="mt-4 pt-4 border-t border-dark-200/50 dark:border-dark-700/50">
                <label className="text-xs text-dark-400 dark:text-dark-500 mb-2 block">查询参数</label>
                <div className="space-y-2">
                  {parsedUrl.params.map((p, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="px-2 py-0.5 text-xs rounded bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-mono">{p.key}</span>
                      <span className="text-xs text-dark-400">=</span>
                      <span className="px-2 py-0.5 text-xs rounded bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 font-mono">{p.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <footer className="text-center py-8 border-t border-dark-200 dark:border-dark-800">
          <p className="text-xs text-dark-400 dark:text-dark-500">
            UrlForge — URL 编码/解码工具 · 数据在浏览器本地处理 ·{' '}
            <a href="https://github.com/watermelontip/url-forge" target="_blank" rel="noopener noreferrer" className="text-primary-500 hover:text-primary-400 transition-colors">GitHub</a>
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;