# EA Employee App — Manual Test Cases

> URL: `http://eaapp.somee.com/`

**Conventions**
- **Test ID**: `EA-<AREA>-<NNN>` (e.g., `EA-HOME-001`)
- **Priority**: P1 (critical), P2 (important), P3 (low)
- **Tags**: `smoke`, `regression`, `security`, `accessibility`, `performance`
- **Selectors (recommended)**: `input[name="Name"]`, `input[name="Salary"]`, `input[name="DurationWorked"]`, `input[name="Grade"]`, `input[name="Email"]`, table rows `table tbody tr`, action links by link text `Edit`, `Delete`, `Benefits`.

**Global preconditions & notes**
- Base URL: `http://eaapp.somee.com/`
- Use a clean test account or unique test data (e.g., `Auto<timestamp>`). Clean up created test records after runs.
- Verify both client-side and server-side validation (disable JS to test server-side validation where possible).
- When verifying changes, check both UI feedback and HTTP responses where feasible.

---

## Home

### EA-HOME-001 — Home page load & content
- Priority: P2; Tags: `smoke`, `accessibility`
- Preconditions: none
- Steps:
  1. Navigate to `http://eaapp.somee.com/`
  2. Verify banner image is visible
  3. Verify top navigation contains `Home`, `About`, `Employee List`, `Register`, `Login`
  4. Verify footer text and links are present
- Expected: Page loads successfully (<3s target), banner, nav and footer are visible; no JS errors.
- Edge cases: slow network, broken image handling.

### EA-HOME-002 — External links
- Priority: P3; Tags: `regression`
- Steps:
  1. Click external links like "Visit now »" or "Learn more »"
  2. Verify they open correctly (new tab or same tab as expected)
- Expected: Links open and return 200; no redirect loops.

---

## About

### EA-ABOUT-001 — About page content
- Priority: P3
- Preconditions: none
- Steps:
  1. Navigate to `/Home/About`
  2. Verify descriptive text about the app is present
  3. Validate navigation links work
- Expected: About content visible; links functional.

---

## Authentication (Register / Login)

### EA-AUTH-001 — Register valid user
- Priority: P1; Tags: `smoke`, `regression`
- Preconditions: Username not already registered
- Steps:
  1. Open `Register`
  2. Fill `UserName`, `Password`, `Confirm password` (same), `Email` with valid values
  3. Click `Register`
- Expected: Registration succeeds and user can log in.
- Sample data: `UserName=AutoUser_<ts>`, `Password=P@ssw0rd1`, `Email=autouser_<ts>@example.com`

### EA-AUTH-002 — Register negative validations
- Priority: P1; Tags: `regression`, `security`
- Steps:
  1. Attempt register with missing fields
  2. Attempt register with mismatched passwords
  3. Attempt register with invalid email (`invalid-email`)
  4. Attempt register with duplicate username
- Expected: Inline validation messages; server rejects invalid submissions.

### EA-AUTH-003 — Login valid credentials
- Priority: P1; Tags: `smoke`
- Preconditions: Valid account exists
- Steps:
  1. Open `Login`
  2. Enter valid `UserName` and `Password`
  3. Click `Log in`
- Expected: User authenticated and redirected to Home or Employee List.

### EA-AUTH-004 — Login invalid credentials
- Priority: P1; Tags: `security`
- Steps:
  1. Open `Login`
  2. Try incorrect password
  3. Try SQL-like payload in username (e.g., `' OR '1'='1`)
- Expected: Login rejected with a generic error message; no stack traces or sensitive info exposed.

### EA-AUTH-005 — Session persistence & logout
- Priority: P2
- Steps:
  1. Log in with valid credentials
  2. Navigate to multiple pages
  3. Close and reopen tab/browser and verify session behavior
  4. Log out if logout available
- Expected: Session persists per application policy; logout clears session.

---

## Employee List
Route: `/Employee`
Columns observed: `Name`, `Salary`, `DurationWorked`, `Grade`, `Email`, `Actions` (`Benefits`, `Edit`, `Delete`).

### EA-EMP-001 — Employee list rendering
- Priority: P1; Tags: `smoke`, `performance`
- Steps:
  1. Navigate to `/Employee`
  2. Verify `Search` input and table headers
  3. Verify multiple rows load
- Expected: Table renders with rows; no JS errors.

### EA-EMP-002 — Search behavior
- Priority: P1; Tags: `regression`
- Preconditions: Employee data exists
- Steps:
  1. Enter partial name (e.g., `John`) in Search
  2. Trigger search (Enter or button)
- Expected: Table filters to matching rows; empty state indicates no results.
- Edge cases: case-insensitive search, whitespace-only input.

### EA-EMP-003 — Table row content correctness
- Priority: P2
- Steps:
  1. Inspect a row's columns
  2. Verify `Salary` and `DurationWorked` numeric formatting, `Grade` integer, `Email` is valid format
- Expected: Values appear in expected formats; email displayed as text or mailto link.

### EA-EMP-004 — Sorting & pagination (if present)
- Priority: P2; Tags: `performance`
- Steps:
  1. Click column headers for `Name` or `Salary` if clickable
  2. Use pagination controls if available
- Expected: Sorting toggles ASC/DESC; pagination loads correct pages. If absent, verify acceptable performance for long lists.

### EA-EMP-005 — Benefits action
- Priority: P2
- Steps:
  1. Click `Benefits` for a row
- Expected: Navigates to benefits page or shows modal related to selected employee.

### EA-EMP-006 — Edit flow (happy path)
- Priority: P1
- Preconditions: At least one employee exists
- Steps:
  1. Click `Edit` on a row
  2. Modify a field (e.g., `Salary`)
  3. Save/Update
  4. Verify change persists in list
- Expected: Form pre-fills fields; updates persist; success message shown.

### EA-EMP-007 — Edit validation & negative tests
- Priority: P1; Tags: `security`, `regression`
- Steps:
  1. On Edit, input invalid email, negative salary, extremely large numbers, or XSS payloads
  2. Attempt to save
- Expected: Validation prevents bad input; sanitization blocks XSS; server rejects invalid data.

### EA-EMP-008 — Delete flow
- Priority: P1
- Preconditions: At least one employee exists
- Steps:
  1. Click `Delete` for a row
  2. Confirm deletion
  3. Verify row removal from list
- Expected: Confirmation shown; record removed on confirm; cancel retains record.

### EA-EMP-009 — Create link
- Priority: P1
- Steps:
  1. Click `Create` or navigate to `/Employee/Create`
- Expected: Create form visible with fields `Name`, `Salary`, `DurationWorked`, `Grade`, `Email`, and `Create` button. `Back to List` link returns to list.

---

## Employee Create / Form Validations

### EA-EMP-010 — Create valid employee
- Priority: P1; Tags: `smoke`, `regression`
- Preconditions: Unique test name/email recommended
- Steps:
  1. Navigate to `/Employee/Create`
  2. Fill `Name`, `Salary`, `DurationWorked`, `Grade`, `Email` with valid data
  3. Click `Create`
- Expected: Redirect to `/Employee` and new row present
- Sample data: `Name=AutoEmp_<ts>`, `Salary=50000`, `DurationWorked=12`, `Grade=2`, `Email=autoemp_<ts>@example.com`

### EA-EMP-011 — Required field checks
- Priority: P1
- Steps:
  1. Submit Create with required fields missing (e.g., Name blank)
- Expected: Inline required-field validation; no record created.

### EA-EMP-012 — Email format validation
- Priority: P1
- Steps:
  1. Submit Create with `Email=invalid-email`
- Expected: Validation error; server rejects invalid email.

### EA-EMP-013 — Numeric boundary tests
- Priority: P2
- Steps:
  1. Submit Salary `0`, `-1`, very large (`1E+13`), and non-numeric (`abc`)
- Expected: App enforces numeric ranges and types; meaningful validation messages shown.

### EA-EMP-014 — Name length and characters
- Priority: P1; Tags: `security`, `accessibility`
- Steps:
  1. Submit very long names (>255), unicode, emojis, or XSS payloads
- Expected: Long names handled per spec (truncated or accepted); scripts sanitized; no XSS.

### EA-EMP-015 — Duplicate record handling
- Priority: P2
- Steps:
  1. Attempt to create a record with an existing unique attribute (e.g., same email)
- Expected: Either allowed or rejected per business rule; prefer rejection with clear message if email is unique.

### EA-EMP-016 — Concurrency stability
- Priority: P3
- Steps:
  1. Edit and delete same employee in two sessions concurrently
- Expected: Final state consistent; proper error handling if resource modified.

---

## Security Tests

### EA-SEC-001 — XSS injection
- Priority: P1; Tags: `security`
- Steps:
  1. Submit `Name` or `Email` containing `<script>alert(1)</script>` or similar
  2. View list and details
- Expected: Inputs are sanitized or encoded; no script execution.

### EA-SEC-002 — SQL injection
- Priority: P1; Tags: `security`
- Steps:
  1. Input SQL-like payloads such as `' OR '1'='1` into search, forms, or login
- Expected: No data leakage; application handles payloads safely.

### EA-SEC-003 — CSRF
- Priority: P2
- Steps:
  1. Inspect forms for anti-forgery tokens (hidden inputs)
  2. Attempt to submit without token (if possible)
- Expected: Server rejects form submissions without a valid anti-forgery token.

---

## Accessibility

### EA-A11Y-001 — Labels & alt attributes
- Priority: P2; Tags: `accessibility`
- Steps:
  1. Verify `label` tags are associated with each input
  2. Verify images have `alt` attributes
  3. Run basic axe/core a11y checks
- Expected: Inputs labeled and images have alt; no critical a11y violations.

### EA-A11Y-002 — Keyboard navigation
- Priority: P2
- Steps:
  1. Tab through all interactive controls and activate them using keyboard
- Expected: Full keyboard operability.

---

## Performance

### EA-PERF-001 — Large list performance
- Priority: P3; Tags: `performance`
- Steps:
  1. Load `/Employee` with many rows
  2. Measure load time and responsiveness when scrolling or interacting
- Expected: Acceptable response time; if performance issues, note thresholds.

---

## Data Cleanup

### EA-CLEAN-001 — Tear down test records
- Priority: P2
- Steps:
  1. Delete test records created during tests via UI or API
  2. Verify they no longer appear in list
- Expected: Records removed; repeated deletion handled gracefully.

---

## Automation notes / selector guidance
- Table rows: `table tbody tr`
- Columns: `td:nth-child(1)` → Name, `td:nth-child(2)` → Salary, etc.
- Buttons/links: locate by link text `Edit`, `Delete`, `Benefits`
- Form fields: `input[name="UserName"]`, `input[name="Password"]`, `input[name="ConfirmPassword"]`, `input[name="Email"]` for auth; `input[name="Name"]`, `input[name="Salary"]`, `input[name="DurationWorked"]`, `input[name="Grade"]`, `input[name="Email"]` for employees.
- Wait strategy: wait for `table tbody` and at least one `tr`, or for a success message element.

---

## Sample test case (JSON-like) for automation intake
```
{
  "testId": "EA-EMP-010",
  "title": "Create valid employee",
  "preconditions": ["No existing employee with email autoemp_123@example.com"],
  "steps": [
    "Navigate to /Employee/Create",
    "Fill Name with AutoEmp_123",
    "Fill Salary with 50000",
    "Fill DurationWorked with 12",
    "Fill Grade with 2",
    "Fill Email with autoemp_123@example.com",
    "Click Create"
  ],
  "expected": "Redirect to /Employee and new record AutoEmp_123 is present in list",
  "priority": "P1",
  "tags": ["regression","smoke"]
}
```

---

_End of file — `tests/eaapp_testcases.md`_
