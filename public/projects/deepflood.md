# DeepFlood

Same-day streamflow nowcasting for local extremes in the Long Đại basin.

- **Context:** Time-Series ML · Quantitative Evaluation · SEAS 2025 team origin · Continued independently
- **Live dashboard:** https://deepflood.haidangtrih.me/
- **Case study:** https://haidangtrih.me/projects/deepflood/

## Validation Results (107 chronological observations)
- **MAE:** 130.8 m³/s (Persistence baseline: 126.9 m³/s)
- **RMSE:** 148.1 m³/s (Persistence baseline: 312.8 m³/s; ~52.6% lower RMSE)
- **NSE:** 0.726 (Persistence baseline: −0.222)
- **Validation peak diagnostic (single event):** Observed 2,576.39 m³/s, Predicted 2,800.68 m³/s (+8.7%, 0 days lag)

## Tech Stack
Python, TensorFlow, Keras, Pandas, Scikit-learn.
