# TrendAI: Fake News & Market Manipulation Detection

## Overview
TrendAI is a system designed to detect and visualize market manipulation in crypto AI narratives. It uses a multi-dimensional scoring system, including an ensemble of 5 NLP models for fake news detection.

## Project Structure
- `ml/`: Machine Learning scripts (training, ensemble, inference).
- `notebooks/`: Jupyter notebooks for experimentation and Kaggle training.
- `data/`: Dataset storage.
- `models/`: Saved model weights.

## ML Setup
1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
2. Run data preparation:
   ```bash
   python ml/data_prep.py
   ```
3. Train models (or use pre-trained):
   ```bash
   python ml/train_model.py --model_name microsoft/deberta-v3-base
   ```
