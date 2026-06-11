import os
import re

directories = ['backend', 'frontend']
terms = ['akuglow', 'sahabatmart']

matches = {}

for term in terms:
    matches[term] = 0

for d in directories:
    for root, dirs, files in os.walk(d):
        if 'node_modules' in dirs:
            dirs.remove('node_modules')
        if '.git' in dirs:
            dirs.remove('.git')
        if 'dist' in dirs:
            dirs.remove('dist')
        for file in files:
            filepath = os.path.join(root, file)
            try:
                with open(filepath, 'r', encoding='utf-8') as f:
                    content = f.read()
                    for term in terms:
                        count = len(re.findall(term, content, re.IGNORECASE))
                        if count > 0:
                            matches[term] += count
            except:
                pass

print("Occurrences:")
for term, count in matches.items():
    print(f"{term}: {count}")
