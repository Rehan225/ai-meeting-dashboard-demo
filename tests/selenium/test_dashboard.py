import os
import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.action_chains import ActionChains
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

BASE_URL = os.getenv("BASE_URL", "https://ai-meeting-dashboard-demo.vercel.app")


@pytest.fixture
def driver():
    options = webdriver.ChromeOptions()
    if os.getenv("HEADLESS", "true").lower() == "true":
        options.add_argument("--headless=new")
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    options.add_argument("--window-size=1440,900")
    drv = webdriver.Chrome(options=options)
    drv.get(BASE_URL)
    yield drv
    drv.quit()


# ---------------------------------------------------------------------------
# Test Case 1: Dashboard KPIs, Recent Meetings Navigation & Meeting Details Tabs
# ---------------------------------------------------------------------------
def test_01_dashboard_kpis_and_meeting_details_tabs(driver):
    wait = WebDriverWait(driver, 15)

    # Verify welcome banner
    welcome = wait.until(
        EC.visibility_of_element_located((By.XPATH, "//h2[contains(text(), 'Welcome back, Rehan')]"))
    )
    assert welcome.is_displayed()

    # Verify initial KPI values (4 Total, 3 Processed, 1 Pending, 8 Action Items)
    expected_kpis = {
        "Total Meetings": "4",
        "Processed": "3",
        "Pending": "1",
        "Action Items": "8",
    }
    for title, expected_val in expected_kpis.items():
        kpi_val = driver.find_element(
            By.XPATH,
            f"//div[contains(@class, 'glass-panel') and .//span[text()='{title}']]//span[contains(@class, 'text-3xl')]"
        ).text
        assert kpi_val == expected_val, f"Expected {title}={expected_val}, got {kpi_val}"

    # Open details for "Q3 Product Strategy Alignment" from Recent Meetings table
    view_btn = driver.find_element(
        By.XPATH,
        "//tr[.//span[text()='Q3 Product Strategy Alignment']]//button[text()='View Details']"
    )
    view_btn.click()

    # Verify Meeting Details page loaded on Transcript tab
    wait.until(EC.visibility_of_element_located((By.XPATH, "//h2[text()='Q3 Product Strategy Alignment']")))
    transcript_search = wait.until(
        EC.visibility_of_element_located((By.CSS_SELECTOR, "input[placeholder='Search transcript phrases...']"))
    )
    transcript_search.send_keys("Kafka")
    assert len(driver.find_elements(By.XPATH, "//p[contains(text(), 'Kafka')]")) >= 1

    # Switch to AI Summary tab and verify summary sections (scoped to main so sidebar buttons are excluded)
    driver.find_element(By.XPATH, "//main//button[.//span[text()='AI Summary']]").click()
    assert wait.until(
        EC.visibility_of_element_located((By.XPATH, "//h3[.//span[text()='Executive Summary']]"))
    ).is_displayed()
    assert driver.find_element(By.XPATH, "//h4[text()='Decisions Made']").is_displayed()

    # Switch to Action Items tab and toggle a task status (In Progress -> Completed)
    driver.find_element(By.XPATH, "//main//button[.//span[text()='Action Items']]").click()
    status_btn = wait.until(
        EC.element_to_be_clickable((
            By.XPATH,
            "//tr[td[contains(text(), 'Deploy Kafka migration script')]]//button"
        ))
    )
    assert "In Progress" in status_btn.text
    status_btn.click()
    assert "Completed" in status_btn.text


# ---------------------------------------------------------------------------
# Test Case 2: Global AI Search Across Transcripts, Summaries & Action Items
# ---------------------------------------------------------------------------
def test_02_global_search_across_categories(driver):
    wait = WebDriverWait(driver, 15)

    # Navigate to Search page via sidebar
    wait.until(EC.element_to_be_clickable((By.XPATH, "//aside//button[.//span[text()='Search']]"))).click()
    wait.until(EC.visibility_of_element_located((By.XPATH, "//h2[text()='Global AI Search']")))

    # Enter query matching transcript, summary, and action item in meet-2
    search_input = driver.find_element(
        By.CSS_SELECTOR, "input[placeholder*='Type search queries']"
    )
    search_input.send_keys("Whisper-v3")

    # Verify categorized result headers and match count appear
    wait.until(EC.visibility_of_element_located((By.XPATH, "//span[contains(., 'matches found')]")))
    assert driver.find_element(By.XPATH, "//h3[contains(., 'Transcript Matches')]").is_displayed()
    assert driver.find_element(By.XPATH, "//h3[contains(., 'Summary Matches')]").is_displayed()
    assert driver.find_element(By.XPATH, "//h3[contains(., 'Action Items')]").is_displayed()

    # Click the action item match and verify navigation to "Weekly Ingestion Architecture Sync"
    driver.find_element(
        By.XPATH, "//p[contains(text(), 'Verify Whisper-v3 transcription accuracy')]"
    ).click()
    wait.until(
        EC.visibility_of_element_located((By.XPATH, "//h2[text()='Weekly Ingestion Architecture Sync']"))
    )


# ---------------------------------------------------------------------------
# Test Case 3: Action Items Kanban Status Transition & Column Counts
# ---------------------------------------------------------------------------
def test_03_action_items_kanban_move_card(driver):
    wait = WebDriverWait(driver, 15)

    # Navigate to Action Items page
    wait.until(EC.element_to_be_clickable((By.XPATH, "//aside//button[.//span[text()='Action Items']]"))).click()
    wait.until(EC.visibility_of_element_located((By.XPATH, "//h2[text()='Action Items Kanban']")))

    # Verify initial column badge counts (Pending: 3, In Progress: 3, Completed: 2)
    pending_col_xpath = "//div[./div[contains(@class, 'border-b') and .//span[text()='Pending']]]"
    in_progress_col_xpath = "//div[./div[contains(@class, 'border-b') and .//span[text()='In Progress']]]"

    pending_col = driver.find_element(By.XPATH, pending_col_xpath)
    in_progress_col = driver.find_element(By.XPATH, in_progress_col_xpath)

    assert pending_col.find_element(By.XPATH, "./div[contains(@class, 'border-b')]/span[contains(@class, 'rounded-full')]").text == "3"
    assert in_progress_col.find_element(By.XPATH, "./div[contains(@class, 'border-b')]/span[contains(@class, 'rounded-full')]").text == "3"

    # Hover over a Pending card and click its "Move Right" button to move it to In Progress
    task_card = pending_col.find_element(
        By.XPATH, ".//div[@draggable='true' and .//h4[contains(text(), 'Increase API Gateway request buffer sizes')]]"
    )
    driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", task_card)
    move_right_btn = task_card.find_element(By.CSS_SELECTOR, "button[title='Move Right']")
    ActionChains(driver).move_to_element(task_card).click(move_right_btn).perform()

    # Verify card moved to In Progress and column counts updated (Pending: 2, In Progress: 4)
    wait.until(
        lambda d: d.find_element(
            By.XPATH, f"{pending_col_xpath}/div[contains(@class, 'border-b')]/span[contains(@class, 'rounded-full')]"
        ).text == "2"
    )
    assert driver.find_element(
        By.XPATH, f"{in_progress_col_xpath}/div[contains(@class, 'border-b')]/span[contains(@class, 'rounded-full')]"
    ).text == "4"
    assert driver.find_element(
        By.XPATH, f"{in_progress_col_xpath}//h4[contains(text(), 'Increase API Gateway request buffer sizes')]"
    ).is_displayed()


# ---------------------------------------------------------------------------
# Test Case 4: Notifications Stream & Mark All as Read Badge Clearing
# ---------------------------------------------------------------------------
def test_04_notifications_mark_all_as_read(driver):
    wait = WebDriverWait(driver, 15)

    # Verify sidebar Notifications badge initially shows 2 unread items
    notif_nav = wait.until(
        EC.element_to_be_clickable((By.XPATH, "//aside//button[.//span[text()='Notifications']]"))
    )
    badge = notif_nav.find_element(By.XPATH, ".//span[contains(@class, 'rounded-full')]")
    assert badge.text == "2"

    # Open Notifications page
    notif_nav.click()
    wait.until(EC.visibility_of_element_located((By.XPATH, "//h2[text()='Activity Stream']")))
    assert driver.find_element(By.XPATH, "//h4[text()='Processing Complete']").is_displayed()

    # Click "Mark all as read"
    mark_all_btn = wait.until(
        EC.element_to_be_clickable((By.XPATH, "//button[.//span[text()='Mark all as read']]"))
    )
    mark_all_btn.click()

    # Verify button and unread badge disappear
    wait.until(EC.invisibility_of_element_located((By.XPATH, "//button[.//span[text()='Mark all as read']]")))
    remaining_badges = driver.find_elements(
        By.XPATH, "//aside//button[.//span[text()='Notifications']]//span[contains(@class, 'rounded-full')]"
    )
    assert len(remaining_badges) == 0


# ---------------------------------------------------------------------------
# Test Case 5: System Health Telemetry & Meeting Directory Filtering
# ---------------------------------------------------------------------------
def test_05_system_monitoring_and_meetings_filtering(driver):
    wait = WebDriverWait(driver, 15)

    # Navigate to System Health page
    wait.until(EC.element_to_be_clickable((By.XPATH, "//aside//button[.//span[text()='System Health']]"))).click()
    wait.until(EC.visibility_of_element_located((By.XPATH, "//h2[text()='Telemetry Monitoring']")))
    assert driver.find_element(By.XPATH, "//span[text()='9/9 Nodes Online']").is_displayed()

    # Verify all 9 architecture service cards are rendered
    expected_services = [
        "API Gateway", "Meeting Service", "Kafka",
        "Transcription Service", "Summarization Service", "Action Item Service",
        "Search Service", "Notification Service", "PostgreSQL",
    ]
    for service_name in expected_services:
        assert driver.find_element(By.XPATH, f"//h3[text()='{service_name}']").is_displayed()
    assert driver.find_element(By.XPATH, "//h3[.//span[text()='System Architecture Topology']]").is_displayed()

    # Navigate to Meetings page and test status tabs + search empty state
    driver.find_element(By.XPATH, "//aside//button[.//span[text()='Meetings']]").click()
    wait.until(EC.visibility_of_element_located((By.XPATH, "//h2[text()='Meeting Archives']")))

    # Filter by Pending -> only "Kafka Event Broker Migration Review" should appear
    driver.find_element(By.XPATH, "//main//button[contains(., 'Pending')]").click()
    assert driver.find_element(By.XPATH, "//h3[contains(text(), 'Kafka Event Broker Migration Review')]").is_displayed()
    assert len(driver.find_elements(By.XPATH, "//h3[contains(text(), 'Q3 Product Strategy Alignment')]")) == 0

    # Search for a non-existent meeting -> verify empty state message
    dir_search = driver.find_element(By.CSS_SELECTOR, "input[placeholder='Search directory...']")
    dir_search.send_keys("NonExistentMeetingXYZ")
    assert wait.until(
        EC.visibility_of_element_located((By.XPATH, "//p[text()='No meetings found matching parameters.']"))
    ).is_displayed()
