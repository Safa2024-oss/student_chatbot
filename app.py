from flask import Flask, render_template, request, jsonify
from database import get_answer

import utils.transport
import utils.session
app = Flask(__name__) 

@app.route('/')
def home():
    return render_template('chatbot.html')

@app.route('/ask', methods=['POST'])
def ask():
    user_message = request.json['message']
    answer = get_answer(user_message)
    return jsonify({'reply': answer})

if __name__ == '__main__':
    app.run(debug=True)
