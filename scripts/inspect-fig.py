"""Read-only inventory. No extraction to disk and no upload."""
import hashlib, json, pathlib, sys, zipfile
paths = [pathlib.Path(p) for p in sys.argv[1:]] or [p for p in pathlib.Path('.').iterdir() if p.suffix.lower()=='.fig']
if not paths: sys.exit('В корне проекта пока нет .fig')
def digest(stream):
    h = hashlib.sha256()
    for block in iter(lambda:stream.read(1<<20), b''): h.update(block)
    return h.hexdigest()
known = {}
for path in pathlib.Path('src').rglob('*'):
    if path.suffix.lower() in {'.png','.jpg','.jpeg','.webp','.svg'}:
        with path.open('rb') as f: known[digest(f)] = str(path)
for path in paths:
    if not zipfile.is_zipfile(path):
        print(path.name, 'формат контейнера требует отдельной проверки')
        continue
    with zipfile.ZipFile(path) as z:
        result = dict(file=path.name, entries=len(z.infolist()),images=[],canvas=None)
        for item in z.infolist():
            if item.is_dir(): continue
            with z.open(item) as f:
                if item.filename=='canvas.fig':
                    result['canvas'] = dict(bytes=item.file_size,header=f.read(8).hex())
                elif item.filename.startswith('images/'):
                    sha=digest(f)
                    result['images'].append(dict(name=item.filename,bytes=item.file_size,sha256=sha,exactMatch=known.get(sha)))
        print(json.dumps(result,ensure_ascii=False,indent=2))
