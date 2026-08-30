# CRM Test Plan

## Application Overview

vtiger CRM application at http://localhost:8888/ with admin/admin login. Test plan covers authentication, navigation, dashboard, contacts management, search/filtering, validation, and logout flows.

## Test Scenarios

### 1. CRM application test plan

**Seed:** `tests/seed.spec.ts`

#### 1.1. Login and authentication

**File:** `specs/crm-test-plan.md`

**Steps:**
  1. Precondition: user is on the CRM login screen with no active session.
    - expect: The login form is visible with User Name and Password fields.
    - expect: The page title indicates vtiger CRM login.
  2. Enter valid credentials: username admin and password admin.
    - expect: The system accepts the credentials.
    - expect: The user is redirected to the Home dashboard.
  3. Verify the authenticated state after a successful login.
    - expect: The top navigation displays Administrator.
    - expect: The Home page loads without redirecting back to the login page.
  4. Attempt login with invalid credentials, such as admin with wrong password, or random username.
    - expect: The login attempt is rejected.
    - expect: The user remains on the login page or sees an error message prompting retry.
  5. Attempt login with blank username or password fields.
    - expect: Validation prevents submission.
    - expect: The user is prompted to complete required fields.
  6. Check session persistence behavior and repeated login attempts.
    - expect: A valid session remains until logout or expiry.
    - expect: Repeated invalid attempts do not grant access.
  7. Edge case: uppercase/lowercase username or password variations, extra spaces, and browser refresh while authenticated.
    - expect: The app preserves valid session behavior consistently or reauthenticates as expected.
    - expect: Unexpected input does not crash the page.

#### 1.2. Dashboard overview

**File:** `specs/crm-test-plan.md`

**Steps:**
  1. Precondition: authenticated user is on the Home page.
    - expect: The dashboard is visible and populated with CRM widgets and summary panels.
    - expect: The current module is Home.
  2. Review the dashboard layout and key KPI modules.
    - expect: Widget sections such as Pending Activities, My Recent FAQs, Key Metrics, and Home Page Dashboard are visible or available.
    - expect: No broken container or empty state prevents page rendering.
  3. Refresh the dashboard and navigate back to Home through the top-level navigation.
    - expect: The page reloads successfully.
    - expect: The dashboard contents remain accessible and stable.
  4. Check navigation affordances from the dashboard to other modules.
    - expect: Users can move from Home to Contacts, Leads, Organizations, Opportunities, and other modules using the top menus.
  5. Negative case: verify no dashboard action should redirect without permission or lead to a blank page.
    - expect: The app should not show a broken or empty page after navigation.
    - expect: Users remain within the CRM workflow.
  6. Edge case: large data set or delayed widgets load on the dashboard.
    - expect: The page remains usable without layout collapse or JS errors.
    - expect: Widgets either render or show a graceful empty state.

#### 1.3. Contacts list and module navigation

**File:** `specs/crm-test-plan.md`

**Steps:**
  1. Precondition: user is authenticated and has access to the Contacts module.
    - expect: The Contacts list page loads with filters, search options, and a contact table.
  2. Open Contacts from the main navigation.
    - expect: The URL changes to the Contacts module and the page title updates to Contacts.
  3. Review the visible list and pagination controls.
    - expect: The contact table displays columns such as Contact Id, First Name, Last Name, Title, Organization Name, Email, Office Phone, Assigned To, and Action.
    - expect: Pagination shows the current record range and page count.
  4. Verify the default filter and alphabetical grouping controls.
    - expect: Filter options such as All, Contacts Address, and Todays Birthday are available.
    - expect: Alphabetic quick-jump links A-Z are visible.
  5. Negative case: attempt to access Contacts without a valid session.
    - expect: The app should prompt for login or redirect away from the protected module.
  6. Edge case: list contains duplicate names, blank fields, or varying data lengths.
    - expect: The table remains readable and row actions continue to work without UI corruption.

#### 1.4. Add contact flow

**File:** `specs/crm-test-plan.md`

**Steps:**
  1. Precondition: user is on the Contacts list page and has permission to create contacts.
    - expect: The create-contact action is available from the Contacts header or quick-create menu.
  2. Open the new contact form and complete a valid contact record with required and optional fields.
    - expect: The form loads with editable fields for first name, last name, title, organization, email, phone, assigned to, and related CRM data.
    - expect: The contact is saved successfully.
  3. Submit a valid record and verify it appears in the contacts list.
    - expect: A success confirmation or page refresh occurs.
    - expect: The newly created contact is visible in the list with the correct values.
  4. Negative case: leave required fields empty, enter invalid email format, or provide a malformed phone number.
    - expect: Submission is blocked.
    - expect: Validation messages indicate which fields are invalid.
  5. Negative case: cancel the create flow before saving.
    - expect: The user returns to the Contacts page without creating a new record.
    - expect: No blank or partial contact is persisted.
  6. Edge case: duplicate contact names, long names, special characters, and optional fields left blank.
    - expect: The system handles data gracefully and preserves valid input without breaking the form layout.

#### 1.5. Edit contact flow

**File:** `specs/crm-test-plan.md`

**Steps:**
  1. Precondition: at least one contact exists in the Contacts list.
    - expect: Each row includes edit and del actions for contact records.
  2. Select a contact and click edit.
    - expect: The edit form loads with the contact’s current data pre-populated.
  3. Update a valid field such as first name, organization, email, or assigned user.
    - expect: The edited values are saved successfully.
    - expect: The updated record appears in the list with changed values.
  4. Negative case: modify fields to invalid values and submit.
    - expect: The update is rejected.
    - expect: Validation messages appear and the original data remains intact until valid input is supplied.
  5. Negative case: attempt to edit a contact that no longer exists or is unavailable.
    - expect: The app handles the missing record gracefully with a relevant error or no data state.
  6. Edge case: multiple rapid edits, clearing a field that should remain required, and refreshing during the edit process.
    - expect: The app keeps data consistent and prevents accidental partial saves.

#### 1.6. Delete contact flow

**File:** `specs/crm-test-plan.md`

**Steps:**
  1. Precondition: a contact exists in the Contacts list and the user is authenticated.
    - expect: Contact row actions include del or delete action.
  2. Delete a single contact from the list.
    - expect: A confirmation dialog or confirmation flow appears before deletion.
    - expect: The record is removed from the list after confirmation.
  3. Verify deletion persistence after page refresh or navigation away and back.
    - expect: The deleted contact is no longer visible in the Contacts list.
    - expect: Any counts or filters update accordingly.
  4. Negative case: cancel the delete action.
    - expect: The record remains in the list and no data is lost.
  5. Negative case: delete a record and then attempt an invalid second delete or stale row action.
    - expect: The system should not mis-handle stale references or cause a page error.
  6. Edge case: deleting the last record in a filtered result set, deleting while filtered, or deleting multiple records in sequence.
    - expect: The app handles empty results and filtered states without crashing.

#### 1.7. Search and filter functionality

**File:** `specs/crm-test-plan.md`

**Steps:**
  1. Precondition: the Contacts page is loaded with multiple records available.
    - expect: The search field and filter controls are visible, and the contact table is populated.
  2. Search by a known contact field such as first name, last name, email, or contact ID.
    - expect: Only matching contacts remain in the list or are highlighted appropriately.
    - expect: The record count updates to reflect the search result.
  3. Use the advanced search options, including Search for and In dropdown fields.
    - expect: The search criteria are applied and results match the selected filters.
  4. Use the alphabetical quick-links A-Z and filter presets such as All, Contacts Address, and Todays Birthday.
    - expect: The list updates to show the subset matching the selected filter or letter group.
  5. Negative case: search for a value that does not exist or use an invalid filter combination.
    - expect: The system returns no results or a clear empty state rather than throwing an error.
  6. Edge case: case-insensitive searches, partial matches, empty search input, and clearing search criteria.
    - expect: The app behaves predictably, shows all records after clear, and ignores irrelevant whitespace or case mismatches.

#### 1.8. Form validation and field-level integrity

**File:** `specs/crm-test-plan.md`

**Steps:**
  1. Precondition: user is on the Create Contact form or Edit Contact form.
    - expect: Required and optional fields are clearly visible and editable.
  2. Submit a blank form or required fields left empty.
    - expect: The app prevents submit and shows field-level validation errors for missing required values.
  3. Enter invalid email addresses, phone numbers, and overlong text values.
    - expect: Validation blocks invalid input and highlights the specific field(s).
  4. Enter boundary-value text such as maximum length name, special characters, and symbols.
    - expect: The form remains stable and either accepts valid data or shows a message for unsupported content.
  5. Negative case: use duplicate contact values that trigger uniqueness constraints if the system enforces them.
    - expect: The user receives a relevant message and the record is not created or updated incorrectly.
  6. Edge case: browser back/forward navigation while partially filled form is open.
    - expect: The app should not lose data unexpectedly, and should not save incomplete or invalid records automatically.

#### 1.9. Navigation between pages and module continuity

**File:** `specs/crm-test-plan.md`

**Steps:**
  1. Precondition: user is authenticated and currently on the Contacts page.
    - expect: Top-level navigation is visible and includes Home, Calendar, Leads, Organizations, Contacts, Opportunities, Products, Documents, Email, Trouble Tickets, Dashboard, and More.
  2. Click through Home, Dashboard, and Contacts using the menu bar.
    - expect: Each module loads its corresponding page without stale state or missing content.
  3. Use the breadcrumbs and page title to confirm the active module.
    - expect: The correct module is displayed in the browser page title and the active tab state.
  4. Use the Quick Create menu to begin creating another record from a different module.
    - expect: The workflow opens the correct creation form without logging the user out or losing the current session.
  5. Negative case: try to navigate to a protected URL manually while logged out or with a stale session.
    - expect: The app redirects to login or raises a session error rather than exposing confidential CRM data.
  6. Edge case: open multiple tabs or use browser refresh while switching pages.
    - expect: Session continuity is stable and the app returns to a valid page state instead of a broken or blank page.

#### 1.10. Logout and session termination

**File:** `specs/crm-test-plan.md`

**Steps:**
  1. Precondition: user is authenticated and on any module page.
    - expect: The user menu is available with account options such as My Preferences and Sign Out.
  2. Click Sign Out from the user menu.
    - expect: The session ends and the user is redirected to the login page.
  3. Confirm the post-logout state.
    - expect: Credentials are no longer accepted without re-login, and protected module pages redirect to authentication.
  4. Negative case: access the application after logout using browser back/forward buttons.
    - expect: The app should prompt for login, or the session should be invalidated so protected pages are not accessible.
  5. Edge case: logout from a form page or while a search/filter is active.
    - expect: The system terminates the user session cleanly without leaving a partially entered form or stale filter state visible to the next user.
