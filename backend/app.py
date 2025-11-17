from flask import Flask, jsonify, request
from flask_cors import CORS
import os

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

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
