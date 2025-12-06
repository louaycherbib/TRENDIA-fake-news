from transformers import AutoTokenizer, AutoModelForSequenceClassification
import time

models_to_download = [
    "roberta-large",
    "xlnet-base-cased",
    "google/electra-large-discriminator"
]

print("🚀 Starting manual model download...")

for model_name in models_to_download:
    print(f"\n⬇️ Downloading {model_name}...")
    try:
        start = time.time()
        AutoTokenizer.from_pretrained(model_name)
        AutoModelForSequenceClassification.from_pretrained(model_name)
        end = time.time()
        print(f"✅ Successfully downloaded {model_name} in {end - start:.2f}s")
    except Exception as e:
        print(f"❌ Failed to download {model_name}: {e}")

print("\n✨ All downloads attempted. Please restart backend.")
