from pathlib import Path
import json
root = Path(__file__).resolve().parent
patch = json.loads((root / "traductions-a-fusionner.json").read_text(encoding="utf-8"))
for lang, changes in patch.items():
    p = root / "Lang" / "JSON" / (lang + ".json")
    if not p.is_file():
        raise SystemExit(f"Fichier introuvable : {p}. Place ce script dans la racine du portfolio existant.")
for lang, changes in patch.items():
    p = root / "Lang" / "JSON" / (lang + ".json")
    data = json.loads(p.read_text(encoding="utf-8-sig"))
    p.write_text(json.dumps({**data, **changes}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Mis à jour : {p.name}")
