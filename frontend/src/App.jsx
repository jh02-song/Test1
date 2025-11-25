import { useState, useEffect } from 'react'
import './App.css'
import Charts from './Charts'

function App() {
  const [message, setMessage] = useState('')
  const [input, setInput] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)
  const [currentTab, setCurrentTab] = useState('home')
  const [chartData, setChartData] = useState(null)
  const [chartLoading, setChartLoading] = useState(false)

  useEffect(() => {
    // 백엔드에서 초기 메시지 가져오기
    fetch('/api/hello')
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => console.error('Error:', err))
  }, [])

  // 차트 탭으로 전환 시 데이터 로드
  useEffect(() => {
    if (currentTab === 'charts' && !chartData) {
      fetchChartData()
    }
  }, [currentTab])

  const fetchChartData = async () => {
    setChartLoading(true)
    try {
      const res = await fetch('/api/charts')
      const data = await res.json()
      setChartData(data)
    } catch (err) {
      console.error('Error fetching chart data:', err)
    } finally {
      setChartLoading(false)
    }
  }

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

  const refreshChartData = () => {
    fetchChartData()
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>🚀 React + Python 프로젝트</h1>
        <p className="message">{message || '로딩 중...'}</p>

        {/* 탭 네비게이션 */}
        <div className="tabs">
          <button
            className={`tab-btn ${currentTab === 'home' ? 'active' : ''}`}
            onClick={() => setCurrentTab('home')}
          >
            홈
          </button>
          <button
            className={`tab-btn ${currentTab === 'charts' ? 'active' : ''}`}
            onClick={() => setCurrentTab('charts')}
          >
            차트 대시보드
          </button>
        </div>
      </header>

      <main className="App-main">
        {currentTab === 'home' ? (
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
        ) : (
          <div className="charts-section">
            {chartLoading ? (
              <div className="loading-message">차트 데이터를 불러오는 중...</div>
            ) : (
              <>
                <div className="chart-controls">
                  <button onClick={refreshChartData} className="refresh-btn">
                    🔄 데이터 새로고침
                  </button>
                </div>
                <Charts chartData={chartData} />
              </>
            )}
          </div>
        )}
      </main>
    </div>
  )
}

export default App
