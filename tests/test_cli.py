from medicaidguard.cli import demo_alerts


def test_demo_produces_explained_alerts():
    art, alerts = demo_alerts(n_claims=4000, top_n=2)
    assert art.winner in art.scores
    assert alerts
    assert all("not findings of fraud" in a.narrative() for a in alerts)
