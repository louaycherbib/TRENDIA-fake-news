import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification
import numpy as np
from typing import Dict, List
import time

class SingleModelPredictor:
    """Wrapper for an individual model"""
    
    def __init__(self, model_path: str, model_nickname: str, device: str = 'cuda'):
        self.model_path = model_path
        self.nickname = model_nickname
        self.device = torch.device(device if torch.cuda.is_available() else 'cpu')
        
        print(f"Loading {model_nickname} from {model_path}...")
        try:
            self.tokenizer = AutoTokenizer.from_pretrained(model_path)
            self.model = AutoModelForSequenceClassification.from_pretrained(model_path)
            self.model.to(self.device)
            self.model.eval()
            print(f"✅ {model_nickname} loaded")
        except Exception as e:
            print(f"❌ Failed to load {model_nickname}: {e}")
            self.model = None

    def predict(self, text: str) -> Dict:
        if self.model is None:
            return {'fake_probability': 0.5, 'prediction': 0}

        with torch.no_grad():
            inputs = self.tokenizer(
                text,
                truncation=True,
                max_length=512,
                padding=True,
                return_tensors="pt"
            ).to(self.device)
            
            outputs = self.model(**inputs)
            probabilities = torch.softmax(outputs.logits, dim=1)[0]
            
            prediction = torch.argmax(probabilities).item()
            
        return {
            'model': self.nickname,
            'prediction': prediction,
            'fake_probability': probabilities[1].item(),
            'real_probability': probabilities[0].item()
        }

class UltraEnsembleFakeNewsDetector:
    """
    Ensemble of 5 models for high accuracy.
    """
    
    def __init__(self, models_dir="models", device='cuda'):
        self.device = device
        
        self.model_configs = [
            {
                'path': 'microsoft/deberta-v3-base',
                'nickname': 'DeBERTa',
                'weight': 0.35
            },
            {
                'path': 'roberta-base',
                'nickname': 'RoBERTa',
                'weight': 0.25
            },
            {
                'path': 'distilbert-base-uncased',
                'nickname': 'DistilBERT',
                'weight': 0.20
            },
            {
                'path': 'google/electra-small-discriminator',
                'nickname': 'ELECTRA',
                'weight': 0.15
            },
            {
                'path': 'microsoft/deberta-base-mnli',
                'nickname': 'DeBERTa-MNLI',
                'weight': 0.05
            }
        ]
        
        self.models = []
        self.weights = []
        self.loading_complete = False
        
        # Start loading in background
        import threading
        self.loading_thread = threading.Thread(target=self._load_models, daemon=True)
        self.loading_thread.start()

    def _load_models(self):
        import concurrent.futures
        
        print("🚀 Starting background parallel model loading...")
        start_time = time.time()

        def load_single_model(config):
            try:
                # Use CPU for larger models if GPU memory is concern, or stick to device
                # For safety in this demo, maybe force CPU if needed, but keeping device for now
                model = SingleModelPredictor(config['path'], config['nickname'], self.device)
                if model.model is not None:
                    return model, config['weight']
            except Exception as e:
                print(f"❌ Error loading {config['nickname']}: {e}")
            return None, None

        with concurrent.futures.ThreadPoolExecutor(max_workers=3) as executor: # Reduced workers to be safer
            future_to_config = {executor.submit(load_single_model, config): config for config in self.model_configs}
            
            for future in concurrent.futures.as_completed(future_to_config):
                model, weight = future.result()
                if model:
                    self.models.append(model)
                    self.weights.append(weight)
                    self._normalize_weights()
                    print(f"✨ {model.nickname} ready! Total loaded: {len(self.models)}")

        self.loading_complete = True
        print(f"✅ All model loading tasks finished in {time.time() - start_time:.2f}s. Final count: {len(self.models)}")

    def _normalize_weights(self):
        total_weight = sum(self.weights)
        if total_weight > 0:
            # We don't overwrite self.weights because it needs to stay aligned with self.models
            # Actually self.weights list corresponds to self.models list index-wise
            pass 

    def predict(self, text: str) -> Dict:
        if not self.models:
            return {
                'prediction': 'system_loading',
                'fake_probability': 0.0,
                'individual_predictions': [],
                'status': 'loading_models'
            }

        individual_predictions = []
        
        # Normalize weights for current set of models
        current_weights = self.weights.copy()
        total_weight = sum(current_weights)
        normalized_weights = [w/total_weight for w in current_weights] if total_weight > 0 else [1/len(current_weights)]*len(current_weights)
        
        for model in self.models:
            pred = model.predict(text)
            individual_predictions.append(pred)
        
        # Weighted Voting
        weighted_fake_prob = sum(
            pred['fake_probability'] * weight
            for pred, weight in zip(individual_predictions, normalized_weights)
        )
        
        final_prediction = 'fake' if weighted_fake_prob > 0.5 else 'real'
        
        return {
            'prediction': final_prediction,
            'fake_probability': weighted_fake_prob,
            'individual_predictions': individual_predictions
        }

if __name__ == "__main__":
    # Test run
    ensemble = UltraEnsembleFakeNewsDetector(device='cpu') # Use CPU for quick test
    text = "BREAKING: Bitcoin hits $100k! Elon Musk buys all of it!"
    result = ensemble.predict(text)
    print(result)
