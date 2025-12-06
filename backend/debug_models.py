from transformers import AutoTokenizer, AutoModelForSequenceClassification
import torch

def test_load():
    model_name = "roberta-large"
    print(f"Attempting to load {model_name}...")
    try:
        tokenizer = AutoTokenizer.from_pretrained(model_name)
        model = AutoModelForSequenceClassification.from_pretrained(model_name)
        print("✅ Success!")
    except Exception as e:
        print(f"❌ Error: {e}")

if __name__ == "__main__":
    test_load()
