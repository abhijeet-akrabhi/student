from playwright.sync_api import sync_playwright

def verify_api_docs():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()

        # Navigate to the API documentation page
        page.goto("http://localhost:4003")

        # Check for the title
        assert page.title() == "SimpleCRUD API"

        # Check for key elements
        assert page.locator("h1").text_content() == "SimpleCRUD API"

        # Check for the GET endpoint card
        assert page.locator(".card .method.get").is_visible()

        # Check for the POST endpoint card
        assert page.locator(".card .method.post").is_visible()

        # Take a screenshot
        page.screenshot(path="verification/api_docs.png", full_page=True)

        browser.close()
        print("Verification script completed successfully.")

if __name__ == "__main__":
    verify_api_docs()
