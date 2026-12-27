"""Command line entry point: `medicaidguard demo`."""

from __future__ import annotations

import argparse
import warnings

import numpy as np


def demo_alerts(n_claims: int = 6000, top_n: int = 3):
    """Generate synthetic data, train every model, and return the top alerts."""
    from .config import GLOBAL_SEED, GeneratorConfig, Settings
    from .data.generator import SyntheticMedicaidEVVGenerator
    from .evaluation.experiments import run_pipeline
    from .explainability.evidence import build_alerts
    from .models.fusion import HybridRiskModel

    settings = Settings(generator=GeneratorConfig(
        n_claims=n_claims, n_providers=20, n_caregivers=max(60, n_claims // 40),
        n_patients=max(120, n_claims // 18), seed=GLOBAL_SEED))
    tables = SyntheticMedicaidEVVGenerator(settings.generator).generate()
    art = run_pipeline(tables, settings)

    test = (art.split == "test").to_numpy()
    prob = np.asarray(art.scores[art.winner]["test"], dtype=float)
    score = 100 * prob / max(prob.max(), 1e-9)
    alerts = build_alerts(
        art.claims.loc[test].reset_index(drop=True),
        art.features.loc[test].reset_index(drop=True),
        score, prob, HybridRiskModel.priority_band(score), top_n=top_n)
    return art, alerts


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(prog="medicaidguard", description=__doc__)
    sub = ap.add_subparsers(dest="command", required=True)
    d = sub.add_parser("demo", help="run a small synthetic example end to end")
    d.add_argument("--claims", type=int, default=6000)
    d.add_argument("--alerts", type=int, default=3)
    args = ap.parse_args(argv)

    warnings.filterwarnings("ignore")
    print(f"Generating about {args.claims:,} synthetic claims and training. "
          "This can take a few minutes.\n")
    art, alerts = demo_alerts(args.claims, args.alerts)
    print(f"\nSelected model on this small sample: {art.winner}. "
          "Scores here will differ from the full benchmark.\n")
    for a in alerts:
        print(a.narrative(), end="\n\n" + "-" * 72 + "\n\n")
    if not alerts:
        print("No high-priority alerts in this sample. Try --claims 12000.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
