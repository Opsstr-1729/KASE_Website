"""Builds 02_seed.sql from seed-data.json.  Usage: python3 supabase/generate_seed.py"""
import json, pathlib
here = pathlib.Path(__file__).parent
T = json.loads((here / 'seed-data.json').read_text())

def lit(v):
    if v is None: return 'null'
    if isinstance(v, bool): return 'true' if v else 'false'
    if isinstance(v, (int, float)): return str(v)
    if isinstance(v, list) and all(isinstance(x, str) for x in v):
        return "array[" + ",".join(lit(x) for x in v) + "]::text[]" if v else "'{}'::text[]"
    if isinstance(v, (dict, list)): return lit(json.dumps(v, ensure_ascii=False)) + '::jsonb'
    return "'" + str(v).replace("'", "''") + "'"

order = ['settings','pages','ticker_items','leaders','highlights','login_links','board_members','team_groups',
         'team_members','activities','centres','partners','providers','notifications','publications',
         'content_blocks','stat_items','sector_stats','rti_officers','social_links','gallery_items','blog_posts']
out = ["-- KASE website – starting content (generated from seed-data.json).",
       "-- Run ONCE after 01_schema.sql. Re-running REPLACES all website content (enquiries are kept).",
       "begin;",
       "truncate " + ", ".join(f"public.{t}" for t in order) + " restart identity cascade;"]
for t in order:
    rows = T.get(t, [])
    if not rows: continue
    if t == 'settings':
        for r in rows:
            out.append(f"insert into public.settings (key, value) values ({lit(r['key'])}, {lit(json.dumps(r['value'], ensure_ascii=False))}::jsonb);")
        continue
    cols = list(rows[0].keys())
    vals = ",\n  ".join("(" + ", ".join(lit(r.get(c)) for c in cols) + ")" for r in rows)
    out.append(f"insert into public.{t} ({', '.join(cols)}) values\n  {vals};")
out.append("select setval(pg_get_serial_sequence('public.team_groups','id'), (select max(id) from public.team_groups));")
out.append("commit;")
(here / '02_seed.sql').write_text("\n\n".join(out) + "\n")
print('wrote', here / '02_seed.sql')
