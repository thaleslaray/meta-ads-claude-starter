"""Every route of the dashboard API must require DASHBOARD_SECRET.

Run from dashboard/:
  uv run --with-requirements requirements.txt python -m unittest discover -s tests
"""

import os
import sys
import unittest
from pathlib import Path

os.environ["META_AD_ACCOUNTS"] = '[{"id":"act_1","name":"Test","label":"Test"}]'
os.environ["META_ACCESS_TOKEN"] = "fake"
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "api"))

from fastapi.testclient import TestClient  # noqa: E402

import index  # noqa: E402

SECRET = "s" * 32
client = TestClient(index.app, raise_server_exceptions=False)


def routes():
    for path, operations in index.app.openapi()["paths"].items():
        url = path.replace("{account_id}", "act_1").replace("{campaign_id}", "1")
        for method in operations:
            yield method.upper(), url
    yield "GET", "/docs"
    yield "GET", "/openapi.json"


class AuthTest(unittest.TestCase):
    def assert_all(self, status, headers=None):
        found = list(routes())
        self.assertGreater(len(found), 6)
        for method, url in found:
            response = client.request(method, url, headers=headers or {}, json={})
            self.assertEqual(response.status_code, status, f"{method} {url}")

    def test_fails_closed_without_server_secret(self):
        os.environ.pop("DASHBOARD_SECRET", None)
        self.assert_all(503, {"Authorization": "Bearer "})

    def test_short_secret_is_refused(self):
        os.environ["DASHBOARD_SECRET"] = "123"
        self.assert_all(503, {"Authorization": "Bearer 123"})

    def test_missing_or_wrong_password(self):
        os.environ["DASHBOARD_SECRET"] = SECRET
        self.assert_all(401)
        self.assert_all(401, {"Authorization": "Bearer wrong"})

    def test_right_password(self):
        os.environ["DASHBOARD_SECRET"] = SECRET
        response = client.get("/api/accounts", headers={"Authorization": f"Bearer {SECRET}"})
        self.assertEqual(response.status_code, 200)


if __name__ == "__main__":
    unittest.main()
