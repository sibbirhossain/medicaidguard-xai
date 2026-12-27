#!/usr/bin/env python3
"""Write the synthetic alerts shown by the static alert explorer (demo.html)."""

from __future__ import annotations

import json
import sys
import warnings
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))
sys.path.insert(0, str(ROOT / "scripts"))
warnings.filterwarnings("ignore")

from train import load_tables  # noqa: E402

from medicaidguard.config import load_settings  # noqa: E402
from medicaidguard.evaluation.experiments import run_pipeline  # noqa: E402
from medicaidguard.explainability.evidence import build_alerts  # noqa: E402
from medicaidguard.explainability.shap_explainer import ShapExplainer  # noqa: E402
from medicaidguard.models.fusion import HybridRiskModel  # noqa: E402


def main(n_alerts: int = 40):
    tables = load_tables()
    art = run_pipeline(tables, load_settings())
    test = (art.split == "test").to_numpy()
    claims = art.claims.loc[test].reset_index(drop=True)
    feats = art.features.loc[test].reset_index(drop=True)
    y = art.labels.to_numpy()[test]
    prob = np.asarray(art.scores[art.winner]["test"], dtype=float)
    score = 100 * prob / max(prob.max(), 1e-9)
    order = np.argsort(-score, kind="stable")
    top = order[: int((prob >= 0.2).sum())]
    # Evenly spaced through the ranked queue, so weaker and wrong alerts appear too.
    pick = np.sort(top[np.linspace(0, len(top) - 1, n_alerts).astype(int)])
    X = art.features.drop(columns=["claim_id"])
    explainer = ShapExplainer(art.models[art.winner], X.sample(300, random_state=0))
    alerts = build_alerts(claims.iloc[pick].reset_index(drop=True),
                          feats.iloc[pick].reset_index(drop=True), score[pick], prob[pick],
                          HybridRiskModel.priority_band(score[pick]), explainer=explainer,
                          min_priority=("low", "medium", "moderate", "high", "critical"))
    labels = dict(zip(claims["claim_id"].astype(str), y, strict=True))
    out = []
    for a in alerts:
        d = a.to_dict()
        out.append({
            "id": d["claim_id"], "date": d["service_date"], "caregiver": d["caregiver_id"],
            "patient": d["patient_id"], "p": round(d["model_probability"], 3),
            "priority": d["review_priority"], "billed": round(d["peer_comparison"]["billed_hours"], 2),
            "authorized": round(d["peer_comparison"]["authorized_hours"], 2),
            "rules": [{"s": e["statement"], "v": round(float(e["severity"]), 2)} for e in d["rule_evidence"]],
            "shap": [{"f": e["feature"], "x": round(float(e["value"]), 3), "v": round(float(e["shap_value"]), 3)}
                     for e in d["feature_evidence"][:5]],
            "injected": bool(labels[d["claim_id"]]),
        })
    out.sort(key=lambda r: -r["p"])
    path = ROOT / "assets" / "demo_alerts.js"
    path.write_text("window.DEMO_ALERTS = " + json.dumps(out, indent=1) + ";\n")
    print(f"{len(out)} alerts, {sum(r['injected'] for r in out)} injected -> {path}")


if __name__ == "__main__":
    main()
