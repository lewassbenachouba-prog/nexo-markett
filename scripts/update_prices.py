import json
from datetime import datetime, timezone
from pathlib import Path

PRICES_FILE = Path("prices.json")

def load_prices():
    if PRICES_FILE.exists():
        return json.loads(PRICES_FILE.read_text(encoding="utf-8"))
    return {"updatedAt": "", "currency": "EUR", "items": {}}

def fetch_offer(item_id: str, merchant: str, current_info: dict):
    """
    Branche ici ton API / flux affilié autorisé (Amazon PA-API, Awin, Rakuten, Effiliation, etc.).
    Cette fonction doit retourner un dict :
      { "price": 129.99, "inStock": True, "url": "https://..." }
    Si aucun appel API n'est configuré, on conserve la donnée existante.
    """
    return current_info

def main():
    data = load_prices()
    items = data.get("items", {})

    for item_id, merchants in items.items():
        if not isinstance(merchants, dict):
            continue
        for m_id, info in merchants.items():
            if not isinstance(info, dict):
                continue
            merchants[m_id] = fetch_offer(item_id, m_id, info)

    data["updatedAt"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    PRICES_FILE.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    print("prices.json mis à jour :", data["updatedAt"])

if __name__ == "__main__":
    main()
