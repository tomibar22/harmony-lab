"""Registers a new workbook: python3 scripts/register.py 08 "blurb for the lesson card" """
import re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
nn, blurb = sys.argv[1], sys.argv[2]
d = root / f"src/units/unit{nn}"
(d / f"Workbook{nn}.tsx").write_text(
    f'import {{ WorkbookPage }} from "../../workbook/WorkbookPage";\nimport {{ WB{nn} }} from "./wb{nn}data";\n\n'
    f"export const Workbook{nn} = () => <WorkbookPage data={{WB{nn}}} />;\n")
r = root / "src/units/registry.ts"; s = r.read_text()
if f"Workbook{nn}" not in s:
    line = next(l for l in s.splitlines() if f'import("./unit{nn}/Unit{nn}")' in l)
    s = s.replace(line, f'{line}\n    workbook: lazy(() => import("./unit{nn}/Workbook{nn}").then((m) => ({{ default: m.Workbook{nn} }}))),')
    r.write_text(s)
u = d / f"Unit{nn}.tsx"; s = u.read_text()
if "WorkbookCta" not in s:
    s = re.sub(r'(import \{ NextUnit \}[^\n]*\n)', r'\1import { WorkbookCta } from "../../workbook/WorkbookCta";\n', s, count=1)
    at = s.index("<NextUnit current") if "<NextUnit current" in s else s.index("<div className=\"next")
    at = s.rindex("\n", 0, at) + 1
    s = s[:at] + f'      <WorkbookCta\n        unitId="{nn}"\n        blurb="{blurb}"\n      />\n\n' + s[at:]
    u.write_text(s)
