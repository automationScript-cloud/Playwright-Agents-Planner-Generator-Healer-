# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: crm-contacts.spec.ts >> CRM contacts management >> creates a valid contact and confirms it appears in the list
- Location: tests\crm-contacts.spec.ts:23:7

# Error details

```
TimeoutError: locator.fill: Timeout 30000ms exceeded.
Call log:
  - waiting for locator('input[name="account_name"]')
    - locator resolved to <input readonly value="" type="text" name="account_name"/>
    - fill("Automation Labs")
  - attempting fill action
    2 × waiting for element to be visible, enabled and editable
      - element is not editable
    - retrying fill action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and editable
      - element is not editable
    - retrying fill action
      - waiting 100ms
    57 × waiting for element to be visible, enabled and editable
       - element is not editable
     - retrying fill action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [ref=f3e1]:
  - table [ref=f3e2]:
    - rowgroup [ref=f3e3]:
      - row [ref=f3e4]:
        - cell [ref=f3e5]:
          - img "vtiger-crm-logo.gif" [ref=f3e6]
        - cell [ref=f3e7]:
          - table [ref=f3e9]:
            - rowgroup [ref=f3e10]:
              - row [ref=f3e11]:
                - cell [ref=f3e12]:
                  - textbox [ref=f3e13]: Search...
                - cell [ref=f3e14]:
                  - link:
                    - /url: javascript:void(0);
                    - img [ref=f3e15] [cursor=pointer]
                - cell [ref=f3e16]:
                  - button "Find" [ref=f3e17] [cursor=pointer]
        - cell [ref=f3e18]:
          - table [ref=f3e19]:
            - rowgroup [ref=f3e20]:
              - row [ref=f3e21]:
                - cell "Administrator" [ref=f3e22]
                - cell [ref=f3e23]
                - cell [ref=f3e25]
                - cell [ref=f3e28]
  - table [ref=f3e30]:
    - rowgroup [ref=f3e31]:
      - row [ref=f3e32]:
        - cell [ref=f3e33]:
          - link [ref=f3e34] [cursor=pointer]:
            - /url: index.php?module=Home&action=index&parenttab=My Home Page
        - cell [ref=f3e36]:
          - table [ref=f3e37]:
            - rowgroup [ref=f3e38]:
              - row [ref=f3e39]:
                - cell [ref=f3e40]
                - cell [ref=f3e42]:
                  - link "Calendar" [ref=f3e43] [cursor=pointer]:
                    - /url: index.php?module=Calendar&action=index
                - cell [ref=f3e44]
                - cell [ref=f3e46]:
                  - link "Leads" [ref=f3e47] [cursor=pointer]:
                    - /url: index.php?module=Leads&action=index
                - cell [ref=f3e48]
                - cell [ref=f3e50]:
                  - link "Organizations" [ref=f3e51] [cursor=pointer]:
                    - /url: index.php?module=Accounts&action=index
                - cell [ref=f3e52]
                - cell [ref=f3e54]:
                  - link "Contacts" [ref=f3e55] [cursor=pointer]:
                    - /url: index.php?module=Contacts&action=index
                - cell [ref=f3e56]
                - cell [ref=f3e58]:
                  - link "Opportunities" [ref=f3e59] [cursor=pointer]:
                    - /url: index.php?module=Potentials&action=index
                - cell [ref=f3e60]
                - cell [ref=f3e62]:
                  - link "Products" [ref=f3e63] [cursor=pointer]:
                    - /url: index.php?module=Products&action=index
                - cell [ref=f3e64]
                - cell [ref=f3e66]:
                  - link "Documents" [ref=f3e67] [cursor=pointer]:
                    - /url: index.php?module=Documents&action=index
                - cell [ref=f3e68]
                - cell [ref=f3e70]:
                  - link "Email" [ref=f3e71] [cursor=pointer]:
                    - /url: index.php?module=Emails&action=index
                - cell [ref=f3e72]
                - cell [ref=f3e74]:
                  - link "Trouble Tickets" [ref=f3e75] [cursor=pointer]:
                    - /url: index.php?module=HelpDesk&action=index
                - cell [ref=f3e76]
                - cell [ref=f3e78]:
                  - link "Dashboard" [ref=f3e79] [cursor=pointer]:
                    - /url: index.php?module=Dashboard&action=index
                - cell [ref=f3e80]
                - cell [ref=f3e82]:
                  - link "More" [ref=f3e83] [cursor=pointer]:
                    - /url: javascript:;
                - cell [ref=f3e85]
                - cell "Quick Create..." [ref=f3e87]:
                  - combobox [ref=f3e88]:
                    - option "Quick Create..." [selected]
                    - option "New Organization"
                    - option "New Asset"
                    - option "New To Do"
                    - option "New Campaign"
                    - option "New Comment"
                    - option "New Contact"
                    - option "New Document"
                    - option "New Event"
                    - option "New Ticket"
                    - option "New Lead"
                    - option "New Opportunity"
                    - option "New PriceBook"
                    - option "New Product"
                    - option "New Project"
                    - option "New Project Milestone"
                    - option "New Project Task"
                    - option "New Service Contract"
                    - option "New Service"
                    - option "New Vendor"
        - cell [ref=f3e89]
  - table [ref=f3e90]:
    - rowgroup [ref=f3e91]:
      - row [ref=f3e92]:
        - cell [ref=f3e93]
      - row [ref=f3e94]:
        - cell [ref=f3e95]:
          - link "Contacts" [ref=f3e96] [cursor=pointer]:
            - /url: index.php?action=ListView&module=Contacts&parenttab=Marketing
        - cell [ref=f3e97]:
          - table [ref=f3e98]:
            - rowgroup [ref=f3e99]:
              - row [ref=f3e100]:
                - cell [ref=f3e101]
                - cell [ref=f3e102]:
                  - table [ref=f3e103]:
                    - rowgroup [ref=f3e104]:
                      - row [ref=f3e105]:
                        - cell [ref=f3e106]:
                          - table [ref=f3e107]:
                            - rowgroup [ref=f3e108]:
                              - row [ref=f3e109]:
                                - cell [ref=f3e110]:
                                  - link [ref=f3e111] [cursor=pointer]:
                                    - /url: index.php?module=Contacts&action=EditView&return_action=DetailView&parenttab=Marketing
                                    - img "Create Contact..." [ref=f3e112]
                                - cell [ref=f3e113]
                - cell [ref=f3e115]
                - cell [ref=f3e116]:
                  - table [ref=f3e117]:
                    - rowgroup [ref=f3e118]:
                      - row [ref=f3e119]:
                        - cell [ref=f3e120]:
                          - link [ref=f3e121] [cursor=pointer]:
                            - /url: javascript:;
                            - img "Open Calendar..." [ref=f3e122]
                        - cell [ref=f3e123]:
                          - link [ref=f3e124] [cursor=pointer]:
                            - /url: javascript:;
                            - img "Show World Clock..." [ref=f3e125]
                        - cell [ref=f3e126]:
                          - link [ref=f3e127] [cursor=pointer]:
                            - /url: "#"
                            - img "Open Calculator..." [ref=f3e128]
                        - cell [ref=f3e129]:
                          - link [ref=f3e130] [cursor=pointer]:
                            - /url: javascript:;
                            - img "Chat..." [ref=f3e131]
                        - cell [ref=f3e132]:
                          - img "Last Viewed" [ref=f3e133]
                - cell [ref=f3e134]
                - cell [ref=f3e135]:
                  - table [ref=f3e136]:
                    - rowgroup [ref=f3e137]:
                      - row [ref=f3e138]:
                        - cell [ref=f3e139]:
                          - link [ref=f3e140] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=Import&step=1&return_module=Contacts&return_action=index&parenttab=Marketing
                            - img "Import Contacts" [ref=f3e141]
                        - cell [ref=f3e142]:
                          - link [ref=f3e143] [cursor=pointer]:
                            - /url: javascript:void(0)
                            - img "Export Contacts" [ref=f3e144]
                        - cell [ref=f3e145]
                - cell [ref=f3e147]
                - cell [ref=f3e148]:
                  - table [ref=f3e149]:
                    - rowgroup [ref=f3e150]:
                      - row [ref=f3e151]:
                        - cell [ref=f3e152]:
                          - link [ref=f3e153] [cursor=pointer]:
                            - /url: index.php?module=Settings&action=ModuleManager&module_settings=true&formodule=Contacts&parenttab=Settings
                            - img "Contacts Settings" [ref=f3e154]
  - table [ref=f3e155]:
    - rowgroup [ref=f3e156]:
      - row [ref=f3e157]:
        - cell [ref=f3e158]
        - cell [ref=f3e160]:
          - generic [ref=f3e161]:
            - text: Creating New Contact
            - separator [ref=f3e162]
            - table [ref=f3e164]:
              - rowgroup [ref=f3e165]:
                - row [ref=f3e166]:
                  - cell [ref=f3e167]:
                    - table [ref=f3e168]:
                      - rowgroup [ref=f3e169]:
                        - row [ref=f3e170]:
                          - cell [ref=f3e171]
                          - cell "Contact Information" [ref=f3e172]
                          - cell [ref=f3e173]
                          - cell [ref=f3e174]
                - row [ref=f3e175]:
                  - cell [ref=f3e176]:
                    - table [ref=f3e177]:
                      - rowgroup [ref=f3e178]:
                        - row [ref=f3e179]:
                          - cell [ref=f3e180]:
                            - table [ref=f3e181]:
                              - rowgroup [ref=f3e182]:
                                - row:
                                  - cell
                                - row [ref=f3e183]:
                                  - cell [ref=f3e184]:
                                    - table [ref=f3e185]:
                                      - rowgroup [ref=f3e186]:
                                        - row [ref=f3e187]:
                                          - cell [ref=f3e188]:
                                            - generic [ref=f3e189]:
                                              - button "Save" [ref=f3e190]
                                              - button "Cancel" [ref=f3e191]
                                        - row [ref=f3e192]:
                                          - cell "Contact Information" [ref=f3e193]
                                        - row [ref=f3e194]:
                                          - cell "First Name" [ref=f3e195]
                                          - cell [ref=f3e196]:
                                            - combobox [ref=f3e197]:
                                              - option "--None--" [selected]
                                              - option "Mr."
                                              - option "Ms."
                                              - option "Mrs."
                                              - option "Dr."
                                              - option "Prof."
                                            - textbox [ref=f3e198]: Playwright
                                          - cell "Contact Id" [ref=f3e199]
                                          - cell [ref=f3e200]:
                                            - textbox [ref=f3e201]: AUTO GEN ON SAVE
                                        - row [ref=f3e202]:
                                          - cell "*Last Name" [ref=f3e203]
                                          - cell [ref=f3e204]:
                                            - textbox [ref=f3e205]: Contact
                                          - cell "Office Phone" [ref=f3e206]
                                          - cell [ref=f3e207]:
                                            - textbox [ref=f3e208]
                                        - row [ref=f3e209]:
                                          - cell "Organization Name" [ref=f3e210]
                                          - cell [ref=f3e211]:
                                            - textbox [ref=f3e212]
                                            - img "Select" [ref=f3e213] [cursor=pointer]
                                            - button "Clear" [ref=f3e214] [cursor=pointer]
                                          - cell "Mobile" [ref=f3e215]
                                          - cell [ref=f3e216]:
                                            - textbox [ref=f3e217]
                                        - row [ref=f3e218]:
                                          - cell "Lead Source" [ref=f3e219]
                                          - cell "--None--" [ref=f3e220]:
                                            - combobox [ref=f3e221]:
                                              - option "--None--" [selected]
                                              - option "Cold Call"
                                              - option "Existing Customer"
                                              - option "Self Generated"
                                              - option "Employee"
                                              - option "Partner"
                                              - option "Public Relations"
                                              - option "Direct Mail"
                                              - option "Conference"
                                              - option "Trade Show"
                                              - option "Web Site"
                                              - option "Word of mouth"
                                              - option "Other"
                                          - cell "Home Phone" [ref=f3e222]
                                          - cell [ref=f3e223]:
                                            - textbox [ref=f3e224]
                                        - row [ref=f3e225]:
                                          - cell "Title" [ref=f3e226]
                                          - cell [ref=f3e227]:
                                            - textbox [active] [ref=f3e228]: QA Engineer
                                          - cell "Other Phone" [ref=f3e229]
                                          - cell [ref=f3e230]:
                                            - textbox [ref=f3e231]
                                        - row [ref=f3e232]:
                                          - cell "Department" [ref=f3e233]
                                          - cell [ref=f3e234]:
                                            - textbox [ref=f3e235]
                                          - cell "Fax" [ref=f3e236]
                                          - cell [ref=f3e237]:
                                            - textbox [ref=f3e238]
                                        - row [ref=f3e239]:
                                          - cell "Email" [ref=f3e240]
                                          - cell [ref=f3e241]:
                                            - textbox [ref=f3e242]
                                          - cell "Birthdate" [ref=f3e243]
                                          - cell [ref=f3e244]:
                                            - textbox [ref=f3e245]
                                            - emphasis [ref=f3e248]: (yyyy-mm-dd)
                                        - row [ref=f3e249]:
                                          - cell "Assistant" [ref=f3e250]
                                          - cell [ref=f3e251]:
                                            - textbox [ref=f3e252]
                                          - cell "Reports To" [ref=f3e253]
                                          - cell [ref=f3e254]:
                                            - textbox [ref=f3e255]
                                            - img "Select" [ref=f3e256] [cursor=pointer]
                                            - button "Clear" [ref=f3e257] [cursor=pointer]
                                        - row [ref=f3e258]:
                                          - cell "Assistant Phone" [ref=f3e259]
                                          - cell [ref=f3e260]:
                                            - textbox [ref=f3e261]
                                          - cell "Secondary Email" [ref=f3e262]
                                          - cell [ref=f3e263]:
                                            - textbox [ref=f3e264]
                                        - row [ref=f3e265]:
                                          - cell "Email Opt Out" [ref=f3e266]
                                          - cell [ref=f3e267]:
                                            - checkbox [ref=f3e268]
                                          - cell "Do Not Call" [ref=f3e269]
                                          - cell [ref=f3e270]:
                                            - checkbox [ref=f3e271]
                                        - row [ref=f3e272]:
                                          - cell "Reference" [ref=f3e273]
                                          - cell [ref=f3e274]:
                                            - checkbox [ref=f3e275]
                                          - cell "*Assigned To" [ref=f3e276]
                                          - cell [ref=f3e277]:
                                            - radio [checked] [ref=f3e278]
                                            - text: User
                                            - radio [ref=f3e279]
                                            - text: Group
                                            - combobox [ref=f3e281]:
                                              - option "Administrator" [selected]
                                        - row [ref=f3e282]:
                                          - cell "Notify Owner" [ref=f3e283]
                                          - cell [ref=f3e284]:
                                            - checkbox [ref=f3e285]
                                        - row [ref=f3e286]:
                                          - cell "Customer Portal Information" [ref=f3e287]
                                        - row [ref=f3e288]:
                                          - cell "Portal User" [ref=f3e289]
                                          - cell [ref=f3e290]:
                                            - checkbox [ref=f3e291]
                                          - cell "Support Start Date" [ref=f3e292]
                                          - cell [ref=f3e293]:
                                            - textbox [ref=f3e294]: 2026-08-30
                                            - emphasis [ref=f3e297]: (yyyy-mm-dd)
                                        - row [ref=f3e298]:
                                          - cell "Support End Date" [ref=f3e299]
                                          - cell [ref=f3e300]:
                                            - textbox [ref=f3e301]: 2027-08-30
                                            - emphasis [ref=f3e304]: (yyyy-mm-dd)
                                        - row [ref=f3e305]:
                                          - cell "Address Information" [ref=f3e306]
                                          - cell "Copy Other Address" [ref=f3e307]:
                                            - radio [ref=f3e308]
                                            - text: Copy Other Address
                                          - cell "Copy Mailing Address" [ref=f3e309]:
                                            - radio [ref=f3e310]
                                            - text: Copy Mailing Address
                                        - row [ref=f3e311]:
                                          - cell "Mailing Street" [ref=f3e312]
                                          - cell [ref=f3e313]:
                                            - textbox [ref=f3e314]
                                          - cell "Other Street" [ref=f3e315]
                                          - cell [ref=f3e316]:
                                            - textbox [ref=f3e317]
                                        - row [ref=f3e318]:
                                          - cell "Mailing PO Box" [ref=f3e319]
                                          - cell [ref=f3e320]:
                                            - textbox [ref=f3e321]
                                          - cell "Other PO Box" [ref=f3e322]
                                          - cell [ref=f3e323]:
                                            - textbox [ref=f3e324]
                                        - row [ref=f3e325]:
                                          - cell "Mailing City" [ref=f3e326]
                                          - cell [ref=f3e327]:
                                            - textbox [ref=f3e328]
                                          - cell "Other City" [ref=f3e329]
                                          - cell [ref=f3e330]:
                                            - textbox [ref=f3e331]
                                        - row [ref=f3e332]:
                                          - cell "Mailing State" [ref=f3e333]
                                          - cell [ref=f3e334]:
                                            - textbox [ref=f3e335]
                                          - cell "Other State" [ref=f3e336]
                                          - cell [ref=f3e337]:
                                            - textbox [ref=f3e338]
                                        - row [ref=f3e339]:
                                          - cell "Mailing Postal Code" [ref=f3e340]
                                          - cell [ref=f3e341]:
                                            - textbox [ref=f3e342]
                                          - cell "Other Postal Code" [ref=f3e343]
                                          - cell [ref=f3e344]:
                                            - textbox [ref=f3e345]
                                        - row [ref=f3e346]:
                                          - cell "Mailing Country" [ref=f3e347]
                                          - cell [ref=f3e348]:
                                            - textbox [ref=f3e349]
                                          - cell "Other Country" [ref=f3e350]
                                          - cell [ref=f3e351]:
                                            - textbox [ref=f3e352]
                                        - row [ref=f3e353]:
                                          - cell "Description Information" [ref=f3e354]
                                        - row [ref=f3e355]:
                                          - cell "Description" [ref=f3e356]
                                          - cell [ref=f3e357]:
                                            - textbox [ref=f3e358]
                                        - row [ref=f3e359]:
                                          - cell "Contact Image Information:" [ref=f3e360]
                                        - row [ref=f3e361]:
                                          - cell "Contact Image" [ref=f3e362]
                                          - cell [ref=f3e363]:
                                            - button "Choose File" [ref=f3e364]
                                        - row [ref=f3e365]:
                                          - cell [ref=f3e366]:
                                            - generic [ref=f3e367]:
                                              - button "Save" [ref=f3e368]
                                              - button "Cancel" [ref=f3e369]
        - cell [ref=f3e370]
  - table [ref=f3e372]:
    - rowgroup [ref=f3e373]:
      - row [ref=f3e374]:
        - cell "Powered by vtiger CRM 5.4.0" [ref=f3e375]
        - cell [ref=f3e377]:
          - generic [ref=f3e378]:
            - text: © 2004-2026
            - link "vtiger.com" [ref=f3e379] [cursor=pointer]:
              - /url: http://www.vtiger.com
            - text: "|"
            - link "Read License" [ref=f3e380] [cursor=pointer]:
              - /url: javascript:mypopup()
            - text: "|"
            - link "Privacy Policy" [ref=f3e381] [cursor=pointer]:
              - /url: http://www.vtiger.com/products/crm/privacy_policy.html
```

# Test source

```ts
  1  | import { expect, Locator, Page } from '@playwright/test';
  2  | 
  3  | export type ContactData = {
  4  |   firstName: string;
  5  |   lastName: string;
  6  |   title?: string;
  7  |   organization?: string;
  8  |   email?: string;
  9  |   phone?: string;
  10 |   assignedTo?: string;
  11 | };
  12 | 
  13 | export class ContactsPage {
  14 |   readonly page: Page;
  15 |   readonly searchInput: Locator;
  16 |   readonly searchButton: Locator;
  17 |   readonly saveButton: Locator;
  18 | 
  19 |   constructor(page: Page) {
  20 |     this.page = page;
  21 |     this.searchInput = page.locator('input[name="search_text"]');
  22 |     this.searchButton = page.locator('input[type="submit"][value*="Search"]');
  23 |     this.saveButton = page.locator('input[name="button"][value*="Save"]');
  24 |   }
  25 | 
  26 |   async goto() {
  27 |     await this.page.goto('http://localhost:8888/index.php?module=Contacts&action=index');
  28 |     await expect(this.searchInput).toBeVisible();
  29 |   }
  30 | 
  31 |   async expectLoaded() {
  32 |     await expect(this.page).toHaveURL(/module=Contacts/);
  33 |     await expect(this.page.locator('text=Contact Id')).toBeVisible();
  34 |     await expect(this.searchInput).toBeVisible();
  35 |   }
  36 | 
  37 |   async searchContact(value: string) {
  38 |     await this.searchInput.fill(value);
  39 |     await this.searchButton.click();
  40 |     await expect(this.page.locator('body')).toContainText(value);
  41 |   }
  42 | 
  43 |   async openNewContactForm() {
  44 |     await this.page.goto('http://localhost:8888/index.php?module=Contacts&action=EditView');
  45 |     await expect(this.page.locator('input[name="firstname"]')).toBeVisible();
  46 |   }
  47 | 
  48 |   async createContact(contactData: ContactData) {
  49 |     await this.openNewContactForm();
  50 |     await this.page.locator('input[name="firstname"]').fill(contactData.firstName);
  51 |     await this.page.locator('input[name="lastname"]').fill(contactData.lastName);
  52 |     if (contactData.title) await this.page.locator('input[name="title"]').fill(contactData.title);
> 53 |     if (contactData.organization) await this.page.locator('input[name="account_name"]').fill(contactData.organization);
     |                                                                                         ^ TimeoutError: locator.fill: Timeout 30000ms exceeded.
  54 |     if (contactData.email) await this.page.locator('input[name="email"]').fill(contactData.email);
  55 |     if (contactData.phone) await this.page.locator('input[name="phone"]').fill(contactData.phone);
  56 |     if (contactData.assignedTo) {
  57 |       await this.page.locator('select[name="assigned_user_id"]').selectOption({ label: contactData.assignedTo });
  58 |     }
  59 |     await this.saveButton.click();
  60 |     await this.page.waitForURL(/module=Contacts/);
  61 |     await expect(this.page.locator('body')).toContainText(contactData.firstName);
  62 |   }
  63 | 
  64 |   async editContact(contactText: string, updates: Partial<ContactData>) {
  65 |     await this.searchContact(contactText);
  66 |     const row = this.page.locator('tr').filter({ hasText: contactText }).first();
  67 |     await row.getByRole('link').nth(0).click();
  68 |     if (updates.firstName) await this.page.locator('input[name="firstname"]').fill(updates.firstName);
  69 |     if (updates.lastName) await this.page.locator('input[name="lastname"]').fill(updates.lastName);
  70 |     if (updates.organization) await this.page.locator('input[name="account_name"]').fill(updates.organization);
  71 |     if (updates.email) await this.page.locator('input[name="email"]').fill(updates.email);
  72 |     if (updates.phone) await this.page.locator('input[name="phone"]').fill(updates.phone);
  73 |     if (updates.title) await this.page.locator('input[name="title"]').fill(updates.title);
  74 |     await this.saveButton.click();
  75 |     await this.page.waitForURL(/module=Contacts/);
  76 |   }
  77 | 
  78 |   async deleteContact(contactText: string) {
  79 |     await this.searchContact(contactText);
  80 |     const row = this.page.locator('tr').filter({ hasText: contactText }).first();
  81 |     await this.page.on('dialog', async dialog => { await dialog.accept(); });
  82 |     await row.locator('a').last().click();
  83 |     await this.page.waitForLoadState('networkidle');
  84 |   }
  85 | }
  86 | 
```