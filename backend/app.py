from flask import Flask, request, jsonify
from flask_cors import CORS
import openai
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

# Load OpenAI API key from .env (or hardcode temporarily if testing)
openai.api_key = os.getenv("OPENAI_API_KEY") or "sk-your-key"

@app.route('/get-hint', methods=['POST'])
def get_hint():
    data = request.get_json()
    problem = data.get('problem', '').strip()

    if not problem:
        return jsonify({'hints': ['❗ Empty problem statement.']}), 400

    # ✅ ACTUAL GPT CALL
    prompt = f'''
You are a DSA mentor. Given this DSA problem, generate 3 to 5 helpful hints to guide a student toward the solution. Start general and become progressively specific. Do NOT give the final solution.

Problem: {problem}
'''

    try:
        response = openai.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.7,
            max_tokens=500
        )
        content = response.choices[0].message.content.strip()
        hints = [line.strip("-• ") for line in content.split("\n") if line.strip()]
        return jsonify({'hints': hints})
    except Exception as e:
        print("OpenAI Error:", e)
        return jsonify({'hints': ['⚠️ Failed to fetch hints.']}), 500

    # ❌ MOCKED GPT RESPONSE (commented out)
    #hints = [
    #    "Start by understanding the brute force approach.",
    #    "Think about how a sliding window might improve performance.",
    #    "Can you calculate sums in O(1) using prefix sums?",
    #    "Try to optimize for time using a dynamic window.",
    #    "Look into Kadane’s Algorithm as a final step."
    #]
    #return jsonify({'hints': hints})


@app.route('/submit-code', methods=['POST'])
def submit_code():
    data = request.get_json()
    code = data.get('code', '').strip()

    if not code:
        return jsonify({
            'review': '❗ Code cannot be empty.',
            'score': None,
            'suggestions': []
        }), 400

    # ✅ ACTUAL GPT REVIEW CALL
    prompt = f"""
You're a senior software engineer reviewing a student's DSA solution. Evaluate the code for:
- Logic correctness
- Time and space complexity
- Edge case handling
- Readability and optimization

Respond in this format:
Review: <2–3 sentence review>
Score: <number>/10
Suggestions:
- <Suggestion 1>
- <Suggestion 2>
- <Suggestion 3>

Code:
{code}
"""

    try:
        response = openai.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.5,
            max_tokens=700
        )
        content = response.choices[0].message.content.strip()

        review, score, suggestions = "N/A", None, []
        for line in content.split("\n"):
            line = line.strip()
            if line.lower().startswith("review:"):
                review = line.split(":", 1)[1].strip()
            elif line.lower().startswith("score:"):
                try:
                    score = int(line.split(":", 1)[1].strip().split("/")[0])
                except:
                    score = None
            elif line.startswith("-"):
                suggestions.append(line.strip("- ").strip())

        return jsonify({
            'review': review,
            'score': score,
            'suggestions': suggestions
        })
    except Exception as e:
        print("OpenAI Error:", e)
        return jsonify({
            'review': '⚠️ Could not process your code. Try again later.',
            'score': None,
            'suggestions': []
        }), 500

    # ❌ MOCKED REVIEW RESPONSE (commented out)
    #review = "Your code works well for the basic case but may miss some edge conditions."
    #score = 7
    #suggestions = [
    #    "Add input validation to handle edge cases.",
    #    "Consider using a hashmap to improve lookup efficiency.",
    #    "Add comments to improve code readability."
    #]
    #return jsonify({
    #    'review': review,
    #    'score': score,
    #    'suggestions': suggestions
    #})


if __name__ == '__main__':
    app.run(debug=True)
