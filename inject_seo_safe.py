import os
import re

pages_dir = "src/pages"
files = [f for f in os.listdir(pages_dir) if f.endswith(".jsx")]

seo_import = 'import SEO from "../components/SEO";\n'

seo_props = {
    "HomePage.jsx": '<SEO title="Home" canonical="https://www.heqasolutions.com/" />',
    "AboutPage.jsx": '<SEO title="About Us" description="Learn about HEQA Solutions and our mission to provide the best exam preparation for students in Cameroon." canonical="https://www.heqasolutions.com/about" />',
    "ContactPage.jsx": '<SEO title="Contact Us" description="Get in touch with HEQA Solutions. Customer support, feedback, and inquiries." canonical="https://www.heqasolutions.com/contact" />',
    "FeaturesPage.jsx": '<SEO title="Features" description="Explore the features of HEQA Solutions app, including offline mode, 50,000+ past questions, and practice tools." canonical="https://www.heqasolutions.com/features" />',
    "PricingPage.jsx": '<SEO title="Pricing" description="Affordable premium plans for HEQA Solutions. Get full access to expert solutions for exams." canonical="https://www.heqasolutions.com/pricing" />',
    "FAQPage.jsx": '<SEO title="FAQ" description="Frequently Asked Questions about HEQA Solutions, subscriptions, downloads, and exams." canonical="https://www.heqasolutions.com/faq" />',
    "PrivacyPage.jsx": '<SEO title="Privacy Policy" description="Privacy policy and data protection for HEQA Solutions." canonical="https://www.heqasolutions.com/privacy" />',
    "TermsPage.jsx": '<SEO title="Terms of Service" description="Terms of service and usage guidelines for HEQA Solutions." canonical="https://www.heqasolutions.com/terms" />',
    "WaitingListPage.jsx": '<SEO title="Waitlist" description="Join the HEQA Solutions waitlist to be notified of updates." canonical="https://www.heqasolutions.com/waitlist" />',
    "DeleteAccountPage.jsx": '<SEO title="Delete Account" canonical="https://www.heqasolutions.com/delete-account" />',
    "DeleteDataPage.jsx": '<SEO title="Delete Data" canonical="https://www.heqasolutions.com/delete-data" />',
    "EmailVerifiedPage.jsx": '<SEO title="Email Verified" canonical="https://www.heqasolutions.com/verified" />',
    "ResetSuccessPage.jsx": '<SEO title="Password Reset Success" canonical="https://www.heqasolutions.com/reset-success" />',
    "NotFoundPage.jsx": '<SEO title="404 - Not Found" />'
}

for file in files:
    filepath = os.path.join(pages_dir, file)
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    if "import SEO" in content:
        continue
        
    # Inject import
    import_match = re.search(r'^import .*?;$', content, re.MULTILINE)
    if import_match:
        content = content[:import_match.end()] + '\n' + seo_import + content[import_match.end():]
    else:
        content = seo_import + '\n' + content

    seo_tag = seo_props.get(file, '<SEO />')
    
    # We want to match: export default function SomePage() { ... return ( <tag> ...
    # Find the main component function definition to ensure we only target the main return statement
    func_match = re.search(r'export default function\s+\w+\s*\([^)]*\)\s*\{', content)
    if not func_match:
        func_match = re.search(r'const\s+\w+\s*=\s*\([^)]*\)\s*=>\s*\{', content)
        
    if func_match:
        start_idx = func_match.end()
        # Find the first `return (` after the start index
        ret_idx = content.find('return (', start_idx)
        if ret_idx != -1:
            # Now find the first tag: <>, <div...>, <section...>
            # We look for `<` after `return (`
            first_bracket = content.find('<', ret_idx)
            if first_bracket != -1:
                # Find the end of this tag `>`
                first_tag_end = content.find('>', first_bracket)
                if first_tag_end != -1:
                    # Inject SEO right after this tag!
                    pos = first_tag_end + 1
                    content = content[:pos] + '\n      ' + seo_tag + content[pos:]

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

print("Safely injected SEO components.")
