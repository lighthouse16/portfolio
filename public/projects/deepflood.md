# DeepFlood

Time-series machine learning for same-day river flow estimation, with a focus on extreme events.

- **Context:** SEAS 2025 · Independently extended from a team prototype (Long Đại basin)
- **Evaluation dashboard:** https://deepflood.haidangtrih.me/
- **Source code:** https://github.com/lighthouse16/deepflood
- **Case study:** https://haidangtrih.me/projects/deepflood/

## Research & approach
- **The challenge:** Rare river-flow surges are difficult to model because ordinary-flow days dominate training data, and careless time-series splits can leak future information.
- **My extension:** I independently extended the original SEAS team prototype for the Long Đại basin, refining its temporal pipeline, sequence model and chronological evaluation. The model uses same-day weather and streamflow observations through the previous day.

## Modeling & validation
- **Time-aware features & validation:** Engineered lagged streamflow, multi-scale rainfall and seasonal features using a chronological 70/30 split and training-only scaling to control data leakage.
  - Evidence: [Feature pipeline](https://github.com/lighthouse16/deepflood/blob/main/scripts/pipeline.py) · [Pipeline tests](https://github.com/lighthouse16/deepflood/blob/main/scripts/test_pipeline.py)
- **Peak-sensitive sequence modeling:** Combined Conv1D, BiLSTM and temporal attention with magnitude-weighted training to emphasize large flow events. Weighting was a modeling choice rather than an isolated ablation result.
  - Evidence: [Training script](https://github.com/lighthouse16/deepflood/blob/main/scripts/train_longdai_v3.py) · [Inference script](https://github.com/lighthouse16/deepflood/blob/main/scripts/generate_predictions_v3.py)
- **52.6% lower RMSE vs persistence:** Across 107 chronological validation days (24 Apr–8 Aug 2025), RMSE was 148.1 vs 312.8 m³/s; MAE was slightly higher (130.8 vs 126.9 m³/s). This validation period was also used for model selection.
  - Evidence: [Evaluation script](https://github.com/lighthouse16/deepflood/blob/main/scripts/evaluate_model.py) · [Evaluation report](https://github.com/lighthouse16/deepflood/blob/main/frontend/data/evaluation_report.json) · [Validation CSV](https://github.com/lighthouse16/deepflood/blob/main/frontend/data/model_comparison_data.csv)

## Validation results (24 Apr–8 Aug 2025, 107 days)
- **RMSE:** 148.1 m³/s vs 312.8 m³/s persistence (52.6% lower)
- **MAE:** 130.8 m³/s vs 126.9 m³/s persistence
- **NSE:** 0.726 vs −0.222 persistence
- **Largest validation peak (12 Jun 2025):** Observed 2,576 m³/s · Predicted 2,801 m³/s · Persistence 642 m³/s

## Architecture
Same-day weather + prior streamflow → Temporal feature pipeline (7-day sequences) → Saved feature scaler → Conv1D / BiLSTM / Temporal Attention → Streamflow estimate → Evaluation & static dashboard.

Training-only branch (offline): chronological 70/30 split, training-only scaler fitting, and peak-weighted MSE training. Observed day-T streamflow is a training and evaluation target only, never an inference input. The published dashboard visualizes precomputed results rather than live TensorFlow inference.

## Tech Stack
Python, TensorFlow, Keras, Pandas, Scikit-learn.
