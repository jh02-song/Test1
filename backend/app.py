from flask import Flask, jsonify, request
from flask_cors import CORS
import os
import random
from datetime import datetime, timedelta

app = Flask(__name__)
CORS(app)  # React 앱에서 API 호출을 허용하기 위한 CORS 설정

@app.route('/api/hello', methods=['GET'])
def hello():
    """초기 메시지를 반환하는 엔드포인트"""
    return jsonify({
        'message': '안녕하세요! React와 Python Flask가 성공적으로 연결되었습니다! 🎉'
    })

@app.route('/api/process', methods=['POST'])
def process_text():
    """텍스트를 처리하는 엔드포인트"""
    try:
        data = request.get_json()
        text = data.get('text', '')

        if not text:
            return jsonify({'error': '텍스트가 필요합니다.'}), 400

        # 간단한 텍스트 처리 (예: 대문자로 변환 + 길이 계산)
        processed = {
            'result': f'입력하신 텍스트: "{text}" | 길이: {len(text)}자 | 대문자: {text.upper()}'
        }

        return jsonify(processed)

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/data', methods=['GET'])
def get_data():
    """샘플 데이터를 반환하는 엔드포인트"""
    sample_data = {
        'users': [
            {'id': 1, 'name': '홍길동', 'email': 'hong@example.com'},
            {'id': 2, 'name': '김철수', 'email': 'kim@example.com'},
            {'id': 3, 'name': '이영희', 'email': 'lee@example.com'}
        ],
        'timestamp': '2025-11-17'
    }
    return jsonify(sample_data)

@app.route('/api/health', methods=['GET'])
def health_check():
    """헬스 체크 엔드포인트"""
    return jsonify({
        'status': 'healthy',
        'service': 'Flask Backend API'
    })

@app.route('/api/charts', methods=['GET'])
def get_chart_data():
    """차트 데이터를 반환하는 엔드포인트"""

    # 라인 차트 데이터 - 월별 매출 추이
    months = ['1월', '2월', '3월', '4월', '5월', '6월']
    sales = [random.randint(10, 30) for _ in range(6)]

    line_data = {
        'x': months,
        'y': sales,
        'type': 'scatter',
        'mode': 'lines+markers',
        'name': '월별 매출',
        'line': {'color': '#61dafb', 'width': 3},
        'marker': {'size': 8}
    }

    # 바 차트 데이터 - 제품별 판매량
    products = ['제품A', '제품B', '제품C', '제품D', '제품E']
    quantities = [random.randint(10, 30) for _ in range(5)]

    bar_data = [{
        'x': products,
        'y': quantities,
        'type': 'bar',
        'name': '판매량',
        'marker': {
            'color': ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8']
        }
    }]

    # 파이 차트 데이터 - 지역별 분포
    regions = ['서울', '부산', '대구', '인천', '광주']
    values = [random.randint(10, 35) for _ in range(5)]

    pie_data = [{
        'values': values,
        'labels': regions,
        'type': 'pie',
        'marker': {
            'colors': ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8']
        },
        'textinfo': 'label+percent',
        'hoverinfo': 'label+value+percent'
    }]

    # 스캐터 차트 데이터 - 두 데이터 세트의 분산도
    x_values = list(range(1, 11))
    y_values_a = [x * 2 + random.randint(-5, 5) for x in x_values]
    y_values_b = [x * 1.5 + random.randint(-3, 3) for x in x_values]

    scatter_data = [
        {
            'x': x_values,
            'y': y_values_a,
            'mode': 'markers',
            'type': 'scatter',
            'name': '데이터 A',
            'marker': {
                'size': 12,
                'color': '#61dafb',
                'line': {'color': 'white', 'width': 2}
            }
        },
        {
            'x': x_values,
            'y': y_values_b,
            'mode': 'markers',
            'type': 'scatter',
            'name': '데이터 B',
            'marker': {
                'size': 12,
                'color': '#a855f7',
                'line': {'color': 'white', 'width': 2}
            }
        }
    ]

    return jsonify({
        'line': line_data,
        'bar': bar_data,
        'pie': pie_data,
        'scatter': scatter_data,
        'generated_at': datetime.now().isoformat()
    })

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
