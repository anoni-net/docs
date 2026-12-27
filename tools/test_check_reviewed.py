#!/usr/bin/env python3
"""check_reviewed.py 的測試。

這支壞掉的症狀是每個月都回報沒有過期的頁面，看起來一切正常，所以每一種該報的情況
各構造一次，確認它報得出來。

    python3 tools/test_check_reviewed.py
"""

import datetime as dt
import pathlib
import sys
import tempfile
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))

import check_reviewed as mod  # noqa: E402

TODAY = dt.date(2027, 5, 1)


def page(date="2026-11", scope="選單名稱", body="選單名稱 2026 年 11 月核對。"):
    fields = "".join(f"  {k}: {v}\n" for k, v in (("date", date), ("scope", scope)) if v)
    return f"---\ntitle: 頁面\nreviewed:\n{fields}icon: x\n---\n\n# 頁面\n\n{body}\n"


class Reviewed(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.docs = pathlib.Path(tmp.name)

    def write(self, path, text):
        file = self.docs / path
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_text(text, encoding="utf-8")

    def run_main(self, *extra, today=TODAY):
        return mod.main(["--docs", str(self.docs), "--today", today.isoformat(), *extra])

    def errors(self):
        return mod.scan(self.docs, TODAY)[1]

    def test_overdue_boundary(self):
        self.write("zh-TW/a.md", page())
        self.assertEqual(self.run_main(today=dt.date(2027, 4, 30)), 0)  # 滿 5 個月
        self.assertEqual(self.run_main(today=dt.date(2027, 5, 1)), 1)  # 滿 6 個月

    def test_validate_ignores_age(self):
        self.write("zh-TW/a.md", page())
        self.assertEqual(self.run_main("--validate", today=dt.date(2030, 1, 1)), 0)

    def test_bad_values(self):
        for text in (page(date="2026-13"), page(date="2026/11"), page(date=""),
                     page(scope=""), page(date="2027-06", body="2027 年 6 月"),
                     page(body="選單名稱 2026 年 10 月核對。")):
            self.write("zh-TW/a.md", text)
            self.assertEqual(len(self.errors()), 1, text)
            self.assertEqual(self.run_main("--validate"), 2)

    def test_english_month_name(self):
        self.write("en/a.md", page(scope="Steps", body="Steps were checked in November 2026."))
        self.assertEqual(self.errors(), [])

    def test_pages_without_reviewed_are_skipped(self):
        self.write("zh-TW/a.md", "---\ntitle: x\n---\n\n# x\n")
        self.write("zh-TW/b.md", "# 沒有 front matter\n")
        self.assertEqual(mod.scan(self.docs, TODAY), ([], []))

    def test_report_merges_languages_and_lists_only_overdue(self):
        self.write("zh-TW/a.md", page())
        self.write("zh-CN/a.md", page(body="2026 年 11 月"))
        self.write("zh-TW/new.md", page(date="2027-04", body="2027 年 4 月"))
        text = mod.report(mod.scan(self.docs, TODAY)[0], TODAY, 6)
        self.assertEqual(text.count("`a.md`"), 1)
        self.assertIn("zh-TW 2026-11、zh-CN 2026-11", text)
        self.assertNotIn("new.md", text)


if __name__ == "__main__":
    unittest.main()
