import os
import re

pages_dir = "src/pages"
files = [f for f in os.listdir(pages_dir) if f.endswith(".jsx")]

for file in files:
    filepath = os.path.join(pages_dir, file)
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Find the SEO tag that was injected
    seo_match = re.search(r'(<SEO [^>]*?/>\s*)', content)
    if seo_match:
        seo_str = seo_match.group(1)
        # Remove it from its current position
        content = content.replace(seo_str, '', 1)
        
        # Now find the opening element after return (
        # It's usually <>, <div>, or <section>
        # We will inject the <SEO> inside the opening <> if it exists, or wrap it if it doesn't.
        # But wait, the easiest way: replace `return (` with `return (\n    <>\n      {SEO_TAG}`
        # AND add `</>` before the final `);`
        
        # Actually, let's see if there is already an opening `<>`
        fragment_match = re.search(r'return\s*\(\s*(<>)?', content)
        if fragment_match and fragment_match.group(1):
            # It already has <>, just insert after it
            content = content[:fragment_match.end()] + '\n      ' + seo_str.strip() + '\n' + content[fragment_match.end():]
        else:
            # No fragment, wrap everything
            # find return (
            ret_match = re.search(r'return\s*\(', content)
            if ret_match:
                # Add `<>` after return (
                content = content[:ret_match.end()] + '\n    <>\n      ' + seo_str.strip() + content[ret_match.end():]
                # Replace the LAST `);` with `</>\n  );`
                last_paren = content.rfind(');')
                if last_paren != -1:
                    content = content[:last_paren] + '  </>\n  ' + content[last_paren:]

        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)

print("Fixed JSX fragments")
