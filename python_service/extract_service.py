from flask import Flask, request, jsonify
import pdfplumber
import docx
import os

app = Flask(__name__)

def extract_pdf(file_path):
    text = ""
    with pdfplumber.open(file_path) as pdf:
        for page in pdf.pages:
            text += page.extract_text() + "\n"
    return text

def extract_docx(file_path):
    doc = docx.Document(file_path)
    return "\n".join([para.text for para in doc.paragraphs])

def text_to_json(text):
    data = {}
    for line in text.splitlines():
        line = line.strip()
        if not line:
            continue
        if ':' in line:
            parts = line.split(':', 1)
            key, value = parts[0].strip(), parts[1].strip()
            data[key] = value
        elif '-' in line:
            parts = line.split('-', 1)
            key, value = parts[0].strip(), parts[1].strip()
            data[key] = value
    return data

@app.route("/extract", methods=["POST"])
def extract():
    data = request.json
    file_path = data.get("file_path")
    filename = data.get("filename", "")
    print("Received path:", file_path)
    print("File exists:", os.path.exists(file_path))

    if not file_path or not os.path.exists(file_path):
        return jsonify({"error": "File not found"}), 400

    if filename.lower().endswith(".pdf"):
        print("for pdf")
        text = extract_pdf(file_path)
    elif filename.lower().endswith(".docx"):
        print("for docx")
        text = extract_docx(file_path)
    else:
        return jsonify({"error": "Unsupported file type"}), 400

    result = json.dumps(text, indent=2)
    return jsonify(result)

if __name__ == "__main__":
    app.run(port=4444)