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
    "EmailVerifiedPage.jsx": '<SEO title="Email Verified" canonical="https://www.heqasolutions.com/email-verified" />',
    "ResetSuccessPage.jsx": '<SEO title="Password Reset Success" canonical="https://www.heqasolutions.com/reset-success" />',
    "NotFoundPage.jsx": '<SEO title="404 - Not Found" />'
}

for file in files:
    filepath = os.path.join(pages_dir, file)
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    if "import SEO" in content:
        continue # Already injected
        
    # Add import statement after the first import or react import
    import_match = re.search(r'^import .*?;$', content, re.MULTILINE)
    if import_match:
        content = content[:import_match.end()] + '\n' + seo_import + content[import_match.end():]
    else:
        content = seo_import + '\n' + content
        
    seo_tag = seo_props.get(file, '<SEO />')
    
    # Inject SEO tag right after the main return statement's opening fragment
    # usually: return ( \n <> or return ( \n <div
    # Let's find: return ( \n <...
    content_new = re.sub(r'(return\s*\(\s*<[^>]+>)', r'\1\n      ' + seo_tag, content, count=1)
    if content == content_new:
        # fallback, find return (\n
        content_new = re.sub(r'(return\s*\()', r'\1\n      ' + seo_tag, content, count=1)
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content_new)

print("Injected SEO components into pages.")
