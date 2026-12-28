#!/usr/bin/env python3
"""check_scenario_entries.py 的測試。三個入口各漏一次，確認都會紅。

跑法：
    python3 tools/test_check_scenario_entries.py
"""

import pathlib
import sys
import tempfile
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))

import check_scenario_entries as mod  # noqa: E402


class ScenarioEntries(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.docs = pathlib.Path(tmp.name)
        for lang, config in mod.CONFIGS.items():
            self.write(f"{lang}/scenarios/a.md", "# A\n")
            self.write(f"{lang}/scenarios/b.md", "# B\n")
            self.write(f"{lang}/scenarios/index.md", "| [A](./a.md) | [B](b.md#節) |\n")
            self.write(f"{lang}/index.md", "[A](./scenarios/a.md)、[B](scenarios/b.md#節)\n")
            self.write(
                config,
                "nav:\n  - scenarios/index.md\n  - scenarios/a.md\n  - 乙: scenarios/b.md\n",
            )

    def write(self, path, text):
        target = self.docs / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(text, encoding="utf-8")

    def test_complete_tree_passes(self):
        self.assertEqual(mod.check(self.docs), [])

    def test_missing_from_table(self):
        self.write("en/scenarios/index.md", "[A](./a.md)\n")
        self.assertEqual(
            mod.check(self.docs), ["scenarios/b.md 沒有列進 docs/en/scenarios/index.md 的對照表"]
        )

    def test_missing_from_home(self):
        self.write("zh-CN/index.md", "[A](./scenarios/a.md)\n")
        self.assertEqual(
            mod.check(self.docs), ["scenarios/b.md 沒有列進 docs/zh-CN/index.md 的首頁連結"]
        )

    def test_missing_from_nav_even_if_commented_or_redirected(self):
        self.write(
            "mkdocs.yml",
            "nav:\n  - scenarios/a.md\n  # - scenarios/b.md\n"
            "redirect_maps:\n  'scenarios/b.md': 'scenarios/a.md'\n",
        )
        self.assertEqual(mod.check(self.docs), ["scenarios/b.md 沒有列進 docs/mkdocs.yml 的 nav"])

    def test_commented_link_and_other_section_do_not_count(self):
        self.write("zh-TW/scenarios/index.md", "[A](./a.md)\n<!-- [B](./b.md) -->\n[B](../tools/b.md)\n")
        self.assertEqual(len(mod.check(self.docs)), 1)

    def test_empty_section_is_an_error(self):
        for name in ("a", "b"):
            (self.docs / f"en/scenarios/{name}.md").unlink()
        self.assertEqual(len(mod.check(self.docs)), 1)


if __name__ == "__main__":
    unittest.main()
