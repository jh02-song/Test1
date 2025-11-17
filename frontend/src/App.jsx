import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('')
  const [input, setInput] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // 백엔드에서 초기 메시지 가져오기
    fetch('/api/hello')
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => console.error('Error:', err))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('/api/process', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: input }),
      })
      const data = await res.json()
      setResponse(data.result)
    } catch (err) {
      console.error('Error:', err)
      setResponse('에러가 발생했습니다.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>🚀 React + Python 프로젝트</h1>
        <p className="message">{message || '로딩 중...'}</p>
      </header>

      <main className="App-main">
        <div className="card">
          <h2>텍스트 처리 테스트</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="텍스트를 입력하세요"
              className="input-field"
            />
            <button type="submit" disabled={loading} className="submit-btn">
              {loading ? '처리 중...' : '전송'}
            </button>
          </form>
          {response && (
            <div className="response">
              <h3>결과:</h3>
              <p>{response}</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
