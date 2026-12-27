# Changelog

All notable changes to this project are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.2.0] - 2026-12-26

### Added
- `medicaidguard demo` command: generates synthetic data, trains, and prints explained alerts.
- Static alert explorer (`demo.html`) built from synthetic test-window alerts.
- GitHub Actions workflow (`.github/workflows/ci.yml`) and `.gitignore`. Both were described in the documentation but missing from the repository.
- Zenodo metadata (`.zenodo.json`).

### Security
- Documented two dependency advisories that have no fixed release (`SECURITY.md`).

### Changed
- Project files moved from the nested `medicaidguard-xai/` folder to the repository root, so the documented setup steps and links work.
- Medicaid improper-payment context updated to the CMS FY2026 fact sheet. The previous chart compared a federal improper-payment estimate with total (federal and state) spending; it now compares FY2025 with FY2026.
- Novelty claims removed or narrowed, and related work on EVV anomalies cited.

### Fixed
- Colab notebook: line breaks were missing inside every cell, and the clone URL was a placeholder.

No reported model metric changed in this release.

## [0.1.0] - 2026-09-13

### Added
- Synthetic Medicaid + EVV data generator with 16 configurable suspicious scenarios and reproducible seeds.
- Public-dataset ingestion framework with licence tracking, checksums and auto-generated data dictionaries.
- Feature pipeline across five families (billing, EVV, temporal, statistical, network) with train-window-only fitting.
- Detection engine: transparent rules, four supervised learners, two unsupervised detectors, two fusion strategies.
- Isotonic calibration fitted on the validation window.
- Statistical validation: bootstrap and cluster-bootstrap CIs, paired bootstrap, DeLong, McNemar.
- Leakage guards as both runtime assertions and pytest cases.
- Experiment suite: baseline comparison, feature ablation, scenario generalisation, class imbalance, operational thresholds, fairness diagnostics, efficiency.
- SHAP global and local explanations with an explicit interpretation boundary.
- Scenario-based operational impact simulator.
- FastAPI backend and eight-page Streamlit dashboard.
- Colab notebook, Docker setup, GitHub Actions CI.

### Known limitations
- No public dataset supports the EVV track; all reported results are on synthetic data with simulated labels.
- Generator and detector were authored together, which inflates detectability of injected scenarios.
