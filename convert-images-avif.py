"""Convert local photos and update site references; keep source images intact."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image
import json

ROOT = Path(__file__).resolve().parent

def convert(source):
    target = source.with_suffix('.avif')
    with Image.open(source) as original:
        original.save(target, 'AVIF', quality=75, speed=6, max_threads=2)
        with Image.open(target) as converted:
            converted.load()
            assert converted.size == original.size, source
    return source, target

if __name__ == '__main__':
    sources = sorted(p for p in (ROOT / 'images').rglob('*')
                     if p.suffix.lower() in {'.png', '.jpg', '.jpeg', '.webp'})
    results = []
    with ThreadPoolExecutor(max_workers=4) as pool:
        for pair in pool.map(convert, sources):
            results.append(pair)
            if len(results) % 30 == 0:
                print(f'Converted and decoded {len(results)}/{len(sources)}', flush=True)
    changed = []
    for file in ROOT.iterdir():
        if file.suffix not in {'.html', '.css', '.js', '.json'}:
            continue
        content = file.read_text(encoding='utf-8')
        updated = content
        for source, target in results:
            updated = updated.replace(source.relative_to(ROOT).as_posix(),
                                      target.relative_to(ROOT).as_posix())
        if updated != content:
            file.write_text(updated, encoding='utf-8')
            changed.append(file.name)
    before = sum(s.stat().st_size for s, _ in results)
    after = sum(t.stat().st_size for _, t in results)
    print(json.dumps({'images': len(results), 'original_bytes': before,
                      'avif_bytes': after, 'saved_percent': round(100*(1-after/before), 1),
                      'updated_files': changed}, indent=2))
