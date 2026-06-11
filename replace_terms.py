import os
import re

directories = ['backend', 'frontend']

def replace_case_preserving(match, new_word):
    word = match.group(0)
    if word.isupper():
        return new_word.upper()
    elif word.istitle() or (len(word) > 0 and word[0].isupper()):
        return new_word.capitalize()
    else:
        return new_word.lower()

def do_replacement(match):
    word = match.group(0)
    if word.lower() == 'akuglow':
        return replace_case_preserving(match, 'linkswear')
    elif word.lower() == 'sahabatmart':
        return replace_case_preserving(match, 'linkswear')
    return word

for d in directories:
    for root, dirs, files in os.walk(d):
        if 'node_modules' in dirs:
            dirs.remove('node_modules')
        if '.git' in dirs:
            dirs.remove('.git')
        if 'dist' in dirs:
            dirs.remove('dist')
        if 'build' in dirs:
            dirs.remove('build')
        if '.go-cache' in dirs:
            dirs.remove('.go-cache')
            
        for file in files:
            if file.endswith(('.png', '.jpg', '.jpeg', '.gif', '.ico', '.svg', '.woff', '.woff2', '.ttf', '.eot', '.pdf', '.zip', '.mp4', '.webm')):
                continue
            if file == 'main' and 'backend' in root:
                continue
                
            filepath = os.path.join(root, file)
            try:
                with open(filepath, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                new_content = re.sub(r'(?i)(akuglow|sahabatmart)', do_replacement, content)
                
                if new_content != content:
                    with open(filepath, 'w', encoding='utf-8') as f:
                        f.write(new_content)
                    print(f"Updated: {filepath}")
            except Exception as e:
                pass
