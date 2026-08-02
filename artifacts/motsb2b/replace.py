import os
import re

directories = ["src/pages", "src/components/layout", "src/components/sections", "src/components/ui"]
files_to_process = []

for root, _, files in os.walk("src"):
    for file in files:
        if file.endswith((".tsx", ".ts")) and ("pages" in root or "components" in root):
            files_to_process.append(os.path.join(root, file))

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Text color replacements
    content = re.sub(r'text-navy/60', 'text-white/60', content)
    content = re.sub(r'text-navy/80', 'text-white/80', content)
    content = re.sub(r'text-navy', 'text-white', content)
    content = re.sub(r'hover:text-navy', 'hover:text-primary', content)
    content = re.sub(r'group-hover:text-navy', 'group-hover:text-primary', content)
    content = re.sub(r'text-dark-text/80', 'text-white/60', content)
    
    # Text teal replacements just in case
    # content = re.sub(r'text-teal-', 'text-orange-', content)

    # Background replacements
    content = re.sub(r'bg-white', 'bg-card', content)
    content = re.sub(r'bg-gray-50/50', 'bg-dark-surface/50', content)
    content = re.sub(r'bg-gray-50', 'bg-dark-surface', content)
    content = re.sub(r'bg-gray-100', 'bg-dark-surface', content)
    content = re.sub(r'hover:bg-gray-50', 'hover:bg-dark-surface/50', content)
    content = re.sub(r'bg-teal-50', 'bg-primary/10', content)
    content = re.sub(r'text-teal-600', 'text-primary', content)
    
    # Explicit white text on dark sections (should stay white)
    # The script blindly changed text-navy to text-white. If it was already bg-navy text-white, it's fine.
    
    # Shadow treatment on dark bg
    content = re.sub(r'shadow-sm', 'shadow-[0_1px_0_rgba(255,255,255,0.05)]', content)
    content = re.sub(r'shadow-md', 'shadow-[0_4px_24px_rgba(0,0,0,0.4)]', content)
    content = re.sub(r'shadow-lg', 'shadow-[0_8px_32px_rgba(0,0,0,0.5)]', content)
    
    # Cards on dark bg: border-border/50 -> border-border
    content = re.sub(r'border-border/50', 'border-border', content)
    content = re.sub(r'border-border/60', 'border-border', content)
    
    # Section dividers: border-white/5 instead of border-border/50 or border-border where it is a section divider.
    # We will do this manually for sections if needed.
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

for fp in files_to_process:
    process_file(fp)

print("Done basic replacements.")
