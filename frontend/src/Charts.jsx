import React from 'react'
import Plot from 'react-plotly.js'
import './Charts.css'

const Charts = ({ chartData }) => {
  // 라인 차트 데이터
  const lineChartData = chartData?.line || {
    x: [1, 2, 3, 4, 5, 6],
    y: [10, 15, 13, 17, 22, 19],
    type: 'scatter',
    mode: 'lines+markers',
    name: '월별 매출',
    line: { color: '#61dafb', width: 3 },
    marker: { size: 8 }
  }

  // 바 차트 데이터
  const barChartData = chartData?.bar || [
    {
      x: ['제품A', '제품B', '제품C', '제품D', '제품E'],
      y: [20, 14, 23, 25, 18],
      type: 'bar',
      name: '판매량',
      marker: { color: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'] }
    }
  ]

  // 파이 차트 데이터
  const pieChartData = chartData?.pie || [
    {
      values: [30, 25, 20, 15, 10],
      labels: ['서울', '부산', '대구', '인천', '광주'],
      type: 'pie',
      marker: {
        colors: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8']
      },
      textinfo: 'label+percent',
      hoverinfo: 'label+value+percent'
    }
  ]

  // 스캐터 차트 데이터
  const scatterChartData = chartData?.scatter || [
    {
      x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      y: [10, 15, 13, 17, 22, 19, 25, 28, 24, 30],
      mode: 'markers',
      type: 'scatter',
      name: '데이터 A',
      marker: {
        size: 12,
        color: '#61dafb',
        line: {
          color: 'white',
          width: 2
        }
      }
    },
    {
      x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      y: [8, 12, 15, 14, 18, 21, 23, 26, 29, 27],
      mode: 'markers',
      type: 'scatter',
      name: '데이터 B',
      marker: {
        size: 12,
        color: '#a855f7',
        line: {
          color: 'white',
          width: 2
        }
      }
    }
  ]

  // 공통 레이아웃 설정
  const commonLayout = {
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(0,0,0,0)',
    font: { color: '#ddd', family: 'Inter, system-ui, sans-serif' },
    margin: { t: 40, r: 20, b: 40, l: 50 },
    showlegend: true,
    legend: {
      bgcolor: 'rgba(0,0,0,0.2)',
      bordercolor: '#444',
      borderwidth: 1
    }
  }

  // 그리드 설정
  const gridConfig = {
    gridcolor: '#444',
    zerolinecolor: '#555'
  }

  return (
    <div className="charts-container">
      <h1 className="charts-title">📊 Plotly.js 차트 대시보드</h1>

      <div className="charts-grid">
        {/* 라인 차트 */}
        <div className="chart-card">
          <h3 className="chart-card-title">라인 차트 (Line Chart)</h3>
          <Plot
            data={[lineChartData]}
            layout={{
              ...commonLayout,
              title: '월별 매출 추이',
              xaxis: {
                title: '월',
                ...gridConfig
              },
              yaxis: {
                title: '매출 (백만원)',
                ...gridConfig
              }
            }}
            config={{ responsive: true, displayModeBar: false }}
            style={{ width: '100%', height: '100%' }}
          />
        </div>

        {/* 바 차트 */}
        <div className="chart-card">
          <h3 className="chart-card-title">바 차트 (Bar Chart)</h3>
          <Plot
            data={barChartData}
            layout={{
              ...commonLayout,
              title: '제품별 판매량',
              xaxis: {
                title: '제품',
                ...gridConfig
              },
              yaxis: {
                title: '판매량',
                ...gridConfig
              }
            }}
            config={{ responsive: true, displayModeBar: false }}
            style={{ width: '100%', height: '100%' }}
          />
        </div>

        {/* 파이 차트 */}
        <div className="chart-card">
          <h3 className="chart-card-title">파이 차트 (Pie Chart)</h3>
          <Plot
            data={pieChartData}
            layout={{
              ...commonLayout,
              title: '지역별 분포'
            }}
            config={{ responsive: true, displayModeBar: false }}
            style={{ width: '100%', height: '100%' }}
          />
        </div>

        {/* 스캐터 차트 */}
        <div className="chart-card">
          <h3 className="chart-card-title">스캐터 차트 (Scatter Plot)</h3>
          <Plot
            data={scatterChartData}
            layout={{
              ...commonLayout,
              title: '데이터 분산도',
              xaxis: {
                title: 'X축',
                ...gridConfig
              },
              yaxis: {
                title: 'Y축',
                ...gridConfig
              }
            }}
            config={{ responsive: true, displayModeBar: false }}
            style={{ width: '100%', height: '100%' }}
          />
        </div>
      </div>

      {/* SVG 예시 추가 */}
      <div className="svg-example">
        <h3 className="chart-card-title">SVG 기본 도형 예시</h3>
        <svg width="100%" height="300" viewBox="0 0 400 300">
          {/* 배경 */}
          <rect width="400" height="300" fill="#2d2d2d" />

          {/* 원 */}
          <circle cx="100" cy="150" r="50" fill="#61dafb" opacity="0.8" />
          <text x="100" y="220" fill="white" textAnchor="middle" fontSize="14">원 (Circle)</text>

          {/* 사각형 */}
          <rect x="180" y="100" width="80" height="80" fill="#a855f7" opacity="0.8" />
          <text x="220" y="220" fill="white" textAnchor="middle" fontSize="14">사각형 (Rect)</text>

          {/* 선 */}
          <line x1="280" y1="100" x2="360" y2="180" stroke="#4ECDC4" strokeWidth="3" />
          <circle cx="280" cy="100" r="5" fill="#4ECDC4" />
          <circle cx="360" cy="180" r="5" fill="#4ECDC4" />
          <text x="320" y="220" fill="white" textAnchor="middle" fontSize="14">선 (Line)</text>

          {/* 경로 (삼각형) */}
          <path d="M 50 50 L 150 50 L 100 10 Z" fill="#FFA07A" opacity="0.8" />

          {/* 텍스트 */}
          <text x="200" y="40" fill="#FFD700" fontSize="24" fontWeight="bold">SVG Graphics</text>
        </svg>
      </div>
    </div>
  )
}

export default Charts
