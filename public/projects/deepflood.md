# DeepFlood

Time-series machine learning for same-day river flow estimation, with a focus on extreme events.

- **Context:** SEAS 2025 · Independently extended from a team prototype (Long Đại basin)
- **Source code:** https://github.com/lighthouse16/deepflood
- **Live dashboard:** https://deepflood.haidangtrih.me/
- **Case study:** https://haidangtrih.me/projects/deepflood/

## Research & approach
- **The challenge:** Rare river-flow surges are difficult to model because ordinary-flow days dominate training data, and careless time-series splits can leak future information.
- **My extension:** I independently extended the original SEAS team prototype for the Long Đại basin, refining its temporal pipeline, sequence model and chronological evaluation. The model uses same-day weather and streamflow observations through the previous day.

## Modeling & validation
- **Time-aware features & validation:** Engineered lagged streamflow, multi-scale rainfall and seasonal features using a chronological 70/30 split and training-only scaling to control data leakage.
  - Evidence: [Feature pipeline](https://github.com/lighthouse16/deepflood/blob/main/scripts/pipeline.py) · [Pipeline tests](https://github.com/lighthouse16/deepflood/blob/main/scripts/test_pipeline.py)
- **Peak-sensitive sequence modeling:** Combined Conv1D, BiLSTM and temporal attention with magnitude-weighted training to emphasize large flow events.
  - Evidence: [Training script](https://github.com/lighthouse16/deepflood/blob/main/scripts/train_longdai_v3.py) · [Inference script](https://github.com/lighthouse16/deepflood/blob/main/scripts/generate_predictions_v3.py)

## Validation results
**52.6% lower RMSE**

Compared with a previous-day persistence baseline across 107 chronological validation days (24 Apr–8 Aug 2025).

DeepFlood 148.1 m³/s · Persistence 312.8 m³/s.

MAE remained slightly higher (130.8 vs 126.9 m³/s). This validation period was used for model selection.

- **12 Jun peak:** Observed 2,576 m³/s · Predicted 2,801 m³/s · Persistence 642 m³/s
- Evidence: [Evaluation script](https://github.com/lighthouse16/deepflood/blob/main/scripts/evaluate_model.py) · [Evaluation report](https://github.com/lighthouse16/deepflood/blob/main/frontend/data/evaluation_report.json) · [Validation CSV](https://github.com/lighthouse16/deepflood/blob/main/frontend/data/model_comparison_data.csv)

## Architecture
Shared temporal features (7-day sequences from same-day weather and prior observed streamflow) feed both offline chronological training (70/30 split → training-only scaler fitting → peak-weighted training → validation checkpoint selection) and inference (which consumes the fitted scalers and trained model). Observed day-T streamflow and previous-day persistence are used only for training and evaluation.

## Tech Stack
Python, TensorFlow, Keras, Pandas, Scikit-learn.
