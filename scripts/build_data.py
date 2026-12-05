"""Build data/listings.js for the website.

Usage:
    python scripts/build_data.py <Airbnb_listing.csv> <MTA_Subway_Stations.csv>

Airbnb_listing.csv : New York City listings export from Inside Airbnb (late 2022).
                     Columns used: id, neighbourhood, neighbourhood_group, latitude,
                     longitude, room_type, accommodates, price (other columns are only
                     used to detect duplicate rows).
MTA CSV            : "MTA Subway Stations" from New York State Open Data.

Only the fields the page needs are written. Listing names, host names and host IDs
are not published. Requires pandas and numpy.
"""
import json
import sys
from pathlib import Path

import numpy as np
import pandas as pd

MIN_PRICE, MAX_PRICE = 10, 1000
ROOMS = ["Entire home/apt", "Private room", "Shared room", "Hotel room"]
GUESTS = ["1-2", "3-4", "5-6", "7+"]
BANDS = ["0-0.5 km", "0.5-1 km", "1 km+"]

if len(sys.argv) != 3:
    sys.exit(__doc__)

raw = pd.read_csv(sys.argv[1], encoding="utf-8-sig")
mta = pd.read_csv(sys.argv[2])

d = raw.copy()
d["price"] = d["price"].str.replace(r"[$,\s]", "", regex=True).astype(float)
# The id column in this export is in scientific notation, so it is not a unique key:
# duplicates are rows identical on every other field.
dup = d.duplicated(subset=[c for c in d.columns if c != "id"])
d = d[~dup]
zero = d["price"] <= 0
d = d[~zero]
outside = (d["price"] < MIN_PRICE) | (d["price"] > MAX_PRICE)
d = d[~outside].reset_index(drop=True)

# distance to the nearest station (haversine, straight line)
la = np.radians(d["latitude"].to_numpy())[:, None]
lo = np.radians(d["longitude"].to_numpy())[:, None]
sla = np.radians(mta["GTFS Latitude"].to_numpy())[None, :]
slo = np.radians(mta["GTFS Longitude"].to_numpy())[None, :]
a = np.sin((sla - la) / 2) ** 2 + np.cos(la) * np.cos(sla) * np.sin((slo - lo) / 2) ** 2
dist = (2 * 6_371_000 * np.arcsin(np.sqrt(a))).min(axis=1).round(0)

boroughs = sorted(d["neighbourhood_group"].unique())
hoods = sorted(d["neighbourhood"].unique())
columns = {
    "borough": d["neighbourhood_group"].map(boroughs.index),
    "hood": d["neighbourhood"].map(hoods.index),
    "room": d["room_type"].map(ROOMS.index),
    "guests": pd.Series(np.digitize(d["accommodates"], [3, 5, 7])),
    "band": pd.Series(np.digitize(dist, [500, 1000], right=True)),
    "price": d["price"].round(0).astype(int),
    "lat": (d["latitude"] * 10000).round().astype(int),
    "lon": (d["longitude"] * 10000).round().astype(int),
}
payload = {
    "boroughs": boroughs, "hoods": hoods, "rooms": ROOMS, "guests": GUESTS, "bands": BANDS,
    "removed": {"duplicates": int(dup.sum()), "zeroPrice": int(zero.sum()), "outside": int(outside.sum())},
    "rawRows": int(len(raw)),
    "columns": {k: [int(x) for x in v] for k, v in columns.items()},
}
out = Path(__file__).resolve().parent.parent / "data" / "listings.js"
out.parent.mkdir(exist_ok=True)
out.write_text("window.LISTINGS=" + json.dumps(payload, separators=(",", ":")) + ";\n", encoding="utf-8")
print(f"{len(d):,} listings -> {out} ({out.stat().st_size / 1e6:.1f} MB)")
