import requests
import json
import sys

BASE_URL = "http://localhost:8000/api"

def test_status():
    try:
        response = requests.get(f"{BASE_URL}/models/status")
        response.raise_for_status()
        data = response.json()
        print("\n=== Model Status ===")
        print(json.dumps(data, indent=2))
        return data
    except Exception as e:
        print(f"Error checking status: {e}")
        return None

def test_analyze(text, label):
    try:
        response = requests.post(
            f"{BASE_URL}/analyze",
            json={"text": text}
        )
        response.raise_for_status()
        data = response.json()
        print(f"\n=== Analysis: {label} ===")
        print(f"Text: {text}")
        print(json.dumps(data, indent=2))
        return data
    except Exception as e:
        print(f"Error analyzing text: {e}")
        return None

if __name__ == "__main__":
    status = test_status()
    
    real_news = "Stock markets closed higher today after positive economic data was released by the federal reserve."
    test_analyze(real_news, "Real News Sample")
    
    fake_news = "BREAKING: Government confirms secret plan to replace all currency with potato chips starting tomorrow!"
    test_analyze(fake_news, "Fake News Sample")
