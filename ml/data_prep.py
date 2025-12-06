import pandas as pd
from datasets import load_dataset
import os

def prepare_data(output_dir="data/processed"):
    """
    Loads the Fake News dataset, preprocesses it, and saves train/val/test splits.
    """
    print("🚀 Loading Datasets...")
    
    # Using the GonzaloA/fake_news dataset as recommended
    try:
        dataset = load_dataset("GonzaloA/fake_news")
    except Exception as e:
        print(f"Error loading dataset: {e}")
        return

    print(f"✅ Dataset loaded: {len(dataset['train'])} samples")

    # Basic preprocessing
    def preprocess_text(example):
        text = example['text']
        # Simple cleanup (can be expanded)
        text = text.strip()
        return {'text': text}

    dataset = dataset.map(preprocess_text)

    # Splits: 70% Train, 15% Val, 15% Test
    # First split train into train and temp (val+test)
    train_test = dataset['train'].train_test_split(test_size=0.3, seed=42)
    train_dataset = train_test['train']
    
    # Split temp into val and test
    val_test = train_test['test'].train_test_split(test_size=0.5, seed=42)
    val_dataset = val_test['train']
    test_dataset = val_test['test']

    print(f"📊 Splits: Train={len(train_dataset)}, Val={len(val_dataset)}, Test={len(test_dataset)}")

    # Save to CSV for easy loading in training scripts
    os.makedirs(output_dir, exist_ok=True)
    
    train_dataset.to_csv(os.path.join(output_dir, "train.csv"))
    val_dataset.to_csv(os.path.join(output_dir, "val.csv"))
    test_dataset.to_csv(os.path.join(output_dir, "test.csv"))
    
    print(f"✅ Data saved to {output_dir}")

if __name__ == "__main__":
    # Adjust path if running from root
    if not os.path.exists("data"):
        os.makedirs("data")
    prepare_data(output_dir="data/processed")
