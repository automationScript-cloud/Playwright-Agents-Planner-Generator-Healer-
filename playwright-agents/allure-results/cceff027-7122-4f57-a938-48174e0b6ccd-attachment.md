# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: crm-contacts.spec.ts >> CRM contacts management >> searches for a contact by name and verifies the filtered result
- Location: tests\crm-contacts.spec.ts:32:7

# Error details

```
TimeoutError: locator.click: Timeout 30000ms exceeded.
Call log:
  - waiting for locator('input[type="submit"][value*="Search"]')

```

# Page snapshot

```yaml
- generic [ref=f2e1]:
  - table [ref=f2e2]:
    - rowgroup [ref=f2e3]:
      - row [ref=f2e4]:
        - cell [ref=f2e5]:
          - img "vtiger-crm-logo.gif" [ref=f2e6]
        - cell [ref=f2e7]:
          - table [ref=f2e9]:
            - rowgroup [ref=f2e10]:
              - row [ref=f2e11]:
                - cell [ref=f2e12]:
                  - textbox [ref=f2e13]: Search...
                - cell [ref=f2e14]:
                  - link:
                    - /url: javascript:void(0);
                    - img [ref=f2e15] [cursor=pointer]
                - cell [ref=f2e16]:
                  - button "Find" [ref=f2e17] [cursor=pointer]
        - cell [ref=f2e18]:
          - table [ref=f2e19]:
            - rowgroup [ref=f2e20]:
              - row [ref=f2e21]:
                - cell "Administrator" [ref=f2e22]
                - cell [ref=f2e23]
                - cell [ref=f2e25]
                - cell [ref=f2e28]
  - table [ref=f2e30]:
    - rowgroup [ref=f2e31]:
      - row [ref=f2e32]:
        - cell [ref=f2e33]:
          - link [ref=f2e34] [cursor=pointer]:
            - /url: index.php?module=Home&action=index&parenttab=My Home Page
        - cell [ref=f2e36]:
          - table [ref=f2e37]:
            - rowgroup [ref=f2e38]:
              - row [ref=f2e39]:
                - cell [ref=f2e40]
                - cell [ref=f2e42]:
                  - link "Calendar" [ref=f2e43] [cursor=pointer]:
                    - /url: index.php?module=Calendar&action=index
                - cell [ref=f2e44]
                - cell [ref=f2e46]:
                  - link "Leads" [ref=f2e47] [cursor=pointer]:
                    - /url: index.php?module=Leads&action=index
                - cell [ref=f2e48]
                - cell [ref=f2e50]:
                  - link "Organizations" [ref=f2e51] [cursor=pointer]:
                    - /url: index.php?module=Accounts&action=index
                - cell [ref=f2e52]
                - cell [ref=f2e54]:
                  - link "Contacts" [ref=f2e55] [cursor=pointer]:
                    - /url: index.php?module=Contacts&action=index
                - cell [ref=f2e56]
                - cell [ref=f2e58]:
                  - link "Opportunities" [ref=f2e59] [cursor=pointer]:
                    - /url: index.php?module=Potentials&action=index
                - cell [ref=f2e60]
                - cell [ref=f2e62]:
                  - link "Products" [ref=f2e63] [cursor=pointer]:
                    - /url: index.php?module=Products&action=index
                - cell [ref=f2e64]
                - cell [ref=f2e66]:
                  - link "Documents" [ref=f2e67] [cursor=pointer]:
                    - /url: index.php?module=Documents&action=index
                - cell [ref=f2e68]
                - cell [ref=f2e70]:
                  - link "Email" [ref=f2e71] [cursor=pointer]:
                    - /url: index.php?module=Emails&action=index
                - cell [ref=f2e72]
                - cell [ref=f2e74]:
                  - link "Trouble Tickets" [ref=f2e75] [cursor=pointer]:
                    - /url: index.php?module=HelpDesk&action=index
                - cell [ref=f2e76]
                - cell [ref=f2e78]:
                  - link "Dashboard" [ref=f2e79] [cursor=pointer]:
                    - /url: index.php?module=Dashboard&action=index
                - cell [ref=f2e80]
                - cell [ref=f2e82]:
                  - link "More" [ref=f2e83] [cursor=pointer]:
                    - /url: javascript:;
                - cell [ref=f2e85]
                - cell "Quick Create..." [ref=f2e87]:
                  - combobox [ref=f2e88]:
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
        - cell [ref=f2e89]
  - table [ref=f2e91]:
    - rowgroup [ref=f2e92]:
      - row [ref=f2e93]:
        - cell [ref=f2e94]
      - row [ref=f2e95]:
        - cell [ref=f2e96]:
          - link "Contacts" [ref=f2e97] [cursor=pointer]:
            - /url: index.php?action=ListView&module=Contacts&parenttab=Marketing
        - cell [ref=f2e98]:
          - table [ref=f2e99]:
            - rowgroup [ref=f2e100]:
              - row [ref=f2e101]:
                - cell [ref=f2e102]
                - cell [ref=f2e103]:
                  - table [ref=f2e104]:
                    - rowgroup [ref=f2e105]:
                      - row [ref=f2e106]:
                        - cell [ref=f2e107]:
                          - table [ref=f2e108]:
                            - rowgroup [ref=f2e109]:
                              - row [ref=f2e110]:
                                - cell [ref=f2e111]:
                                  - link [ref=f2e112] [cursor=pointer]:
                                    - /url: index.php?module=Contacts&action=EditView&return_action=DetailView&parenttab=Marketing
                                    - img "Create Contact..." [ref=f2e113]
                                - cell [ref=f2e114]:
                                  - link [ref=f2e115] [cursor=pointer]:
                                    - /url: javascript:;
                                    - img "Search in Contacts..." [ref=f2e116]
                - cell [ref=f2e117]
                - cell [ref=f2e118]:
                  - table [ref=f2e119]:
                    - rowgroup [ref=f2e120]:
                      - row [ref=f2e121]:
                        - cell [ref=f2e122]:
                          - link [ref=f2e123] [cursor=pointer]:
                            - /url: javascript:;
                            - img "Open Calendar..." [ref=f2e124]
                        - cell [ref=f2e125]:
                          - link [ref=f2e126] [cursor=pointer]:
                            - /url: javascript:;
                            - img "Show World Clock..." [ref=f2e127]
                        - cell [ref=f2e128]:
                          - link [ref=f2e129] [cursor=pointer]:
                            - /url: "#"
                            - img "Open Calculator..." [ref=f2e130]
                        - cell [ref=f2e131]:
                          - link [ref=f2e132] [cursor=pointer]:
                            - /url: javascript:;
                            - img "Chat..." [ref=f2e133]
                        - cell [ref=f2e134]:
                          - img "Last Viewed" [ref=f2e135]
                - cell [ref=f2e136]
                - cell [ref=f2e137]:
                  - table [ref=f2e138]:
                    - rowgroup [ref=f2e139]:
                      - row [ref=f2e140]:
                        - cell [ref=f2e141]:
                          - link [ref=f2e142] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=Import&step=1&return_module=Contacts&return_action=index&parenttab=Marketing
                            - img "Import Contacts" [ref=f2e143]
                        - cell [ref=f2e144]:
                          - link [ref=f2e145] [cursor=pointer]:
                            - /url: javascript:void(0)
                            - img "Export Contacts" [ref=f2e146]
                        - cell [ref=f2e147]:
                          - link [ref=f2e148] [cursor=pointer]:
                            - /url: javascript:;
                            - img "Find Duplicates" [ref=f2e149]
                - cell [ref=f2e150]
                - cell [ref=f2e151]:
                  - table [ref=f2e152]:
                    - rowgroup [ref=f2e153]:
                      - row [ref=f2e154]:
                        - cell [ref=f2e155]:
                          - link [ref=f2e156] [cursor=pointer]:
                            - /url: index.php?module=Settings&action=ModuleManager&module_settings=true&formodule=Contacts&parenttab=Settings
                            - img "Contacts Settings" [ref=f2e157]
      - row [ref=f2e158]:
        - cell [ref=f2e159]
  - table [ref=f2e160]:
    - rowgroup [ref=f2e161]:
      - row [ref=f2e162]:
        - cell [ref=f2e163]
        - cell [ref=f2e165]:
          - table [ref=f2e168]:
            - rowgroup [ref=f2e169]:
              - row [ref=f2e170]:
                - cell [ref=f2e171]:
                  - text: Search
                  - link "Go to Advanced Search" [ref=f2e173] [cursor=pointer]:
                    - /url: "#"
                - cell "Search for" [ref=f2e174]
                - cell [ref=f2e175]:
                  - textbox [active] [ref=f2e176]: Sachin
                - cell "In" [ref=f2e177]
                - cell [ref=f2e178]:
                  - combobox [ref=f2e180]:
                    - option "Contact Id" [selected]
                    - option "First Name"
                    - option "Last Name"
                    - option "Title"
                    - option "Organization Name"
                    - option "Email"
                    - option "Office Phone"
                    - option "Assigned To"
                - cell [ref=f2e181]:
                  - button "Search Now" [ref=f2e182]
                - cell "[x]" [ref=f2e183]
              - row [ref=f2e184]:
                - cell [ref=f2e185]:
                  - table [ref=f2e186]:
                    - rowgroup [ref=f2e187]:
                      - row [ref=f2e188]:
                        - cell "A" [ref=f2e189] [cursor=pointer]
                        - cell "B" [ref=f2e190] [cursor=pointer]
                        - cell "C" [ref=f2e191] [cursor=pointer]
                        - cell "D" [ref=f2e192] [cursor=pointer]
                        - cell "E" [ref=f2e193] [cursor=pointer]
                        - cell "F" [ref=f2e194] [cursor=pointer]
                        - cell "G" [ref=f2e195] [cursor=pointer]
                        - cell "H" [ref=f2e196] [cursor=pointer]
                        - cell "I" [ref=f2e197] [cursor=pointer]
                        - cell "J" [ref=f2e198] [cursor=pointer]
                        - cell "K" [ref=f2e199] [cursor=pointer]
                        - cell "L" [ref=f2e200] [cursor=pointer]
                        - cell "M" [ref=f2e201] [cursor=pointer]
                        - cell "N" [ref=f2e202] [cursor=pointer]
                        - cell "O" [ref=f2e203] [cursor=pointer]
                        - cell "P" [ref=f2e204] [cursor=pointer]
                        - cell "Q" [ref=f2e205] [cursor=pointer]
                        - cell "R" [ref=f2e206] [cursor=pointer]
                        - cell "S" [ref=f2e207] [cursor=pointer]
                        - cell "T" [ref=f2e208] [cursor=pointer]
                        - cell "U" [ref=f2e209] [cursor=pointer]
                        - cell "V" [ref=f2e210] [cursor=pointer]
                        - cell "W" [ref=f2e211] [cursor=pointer]
                        - cell "X" [ref=f2e212] [cursor=pointer]
                        - cell "Y" [ref=f2e213] [cursor=pointer]
                        - cell "Z" [ref=f2e214] [cursor=pointer]
          - table [ref=f2e217]:
            - rowgroup [ref=f2e218]:
              - row [ref=f2e219]:
                - cell [ref=f2e220]:
                  - table [ref=f2e221]:
                    - rowgroup [ref=f2e222]:
                      - row [ref=f2e223]:
                        - cell "Showing Records 1 - 20 of 76" [ref=f2e224]
                        - cell [ref=f2e225]:
                          - table [ref=f2e226]:
                            - rowgroup [ref=f2e227]:
                              - row [ref=f2e228]:
                                - cell [ref=f2e229]:
                                  - table [ref=f2e230]:
                                    - rowgroup [ref=f2e231]:
                                      - row [ref=f2e232]:
                                        - 'cell "Filters : All" [ref=f2e233]':
                                          - generic [ref=f2e234]: "Filters :"
                                          - combobox [ref=f2e235]:
                                            - option "All" [selected]
                                            - option "Contacts Address"
                                            - option "Todays Birthday"
                                        - cell [ref=f2e236]:
                                          - link "Create Filter" [ref=f2e237] [cursor=pointer]:
                                            - /url: index.php?module=Contacts&action=CustomView&parenttab=Marketing
                                          - text: "| Edit | Delete"
                        - cell [ref=f2e238]:
                          - table [ref=f2e239]:
                            - rowgroup [ref=f2e240]:
                              - row [ref=f2e241]:
                                - cell [ref=f2e242]:
                                  - textbox [ref=f2e245]: "1"
                                  - text: of 4
                                  - link "Next" [ref=f2e246] [cursor=pointer]:
                                    - /url: javascript:;
                                  - link "Last" [ref=f2e248] [cursor=pointer]:
                                    - /url: javascript:;
                  - table [ref=f2e250]:
                    - rowgroup [ref=f2e251]:
                      - row [ref=f2e252]:
                        - cell [ref=f2e253]:
                          - button "Delete" [ref=f2e254]
                          - button "Mass Edit" [ref=f2e255]
                          - button "Send Mail" [ref=f2e256]
                          - button "Send SMS" [ref=f2e257]
                  - table [ref=f2e259]:
                    - rowgroup [ref=f2e260]:
                      - row [ref=f2e261]:
                        - cell [ref=f2e262]:
                          - checkbox [ref=f2e263]
                        - cell [ref=f2e264]:
                          - link "Contact Id" [ref=f2e265] [cursor=pointer]:
                            - /url: javascript:;
                        - cell [ref=f2e266]:
                          - link "First Name" [ref=f2e267] [cursor=pointer]:
                            - /url: javascript:;
                        - cell [ref=f2e268]:
                          - link "Last Name" [ref=f2e269] [cursor=pointer]:
                            - /url: javascript:;
                        - cell [ref=f2e270]:
                          - link "Title" [ref=f2e271] [cursor=pointer]:
                            - /url: javascript:;
                        - cell "Organization Name" [ref=f2e272]
                        - cell [ref=f2e273]:
                          - link "Email" [ref=f2e274] [cursor=pointer]:
                            - /url: javascript:;
                        - cell [ref=f2e275]:
                          - link "Office Phone" [ref=f2e276] [cursor=pointer]:
                            - /url: javascript:;
                        - cell [ref=f2e277]:
                          - link "Assigned To" [ref=f2e278] [cursor=pointer]:
                            - /url: javascript:;
                        - cell "Action" [ref=f2e279]
                      - row
                      - row [ref=f2e280]:
                        - cell [ref=f2e281]:
                          - checkbox [ref=f2e282]
                        - cell "CON48" [ref=f2e283]
                        - cell [ref=f2e284]:
                          - link "Sachin" [ref=f2e285] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=186
                        - cell [ref=f2e286]:
                          - link "Gupta" [ref=f2e287] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=186
                        - cell [ref=f2e288]
                        - cell "--" [ref=f2e289]
                        - cell [ref=f2e290]:
                          - link:
                            - /url: javascript:InternalMailer(186,80,'email','Contacts','record_id');
                        - cell [ref=f2e291]
                        - cell "Administrator" [ref=f2e292]
                        - cell [ref=f2e293]:
                          - link "edit" [ref=f2e294] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=EditView&record=186&return_module=Contacts&return_action=index&parenttab=Marketing&return_viewname=7
                          - text: "|"
                          - link "del" [ref=f2e295] [cursor=pointer]:
                            - /url: javascript:confirmdelete("index.php%3Fmodule%3DContacts%26action%3DDelete%26record%3D186%26return_module%3DContacts%26return_action%3Dindex%26parenttab%3DMarketing%26return_viewname%3D7")
                      - row [ref=f2e296]:
                        - cell [ref=f2e297]:
                          - checkbox [ref=f2e298]
                        - cell "CON51" [ref=f2e299]
                        - cell [ref=f2e300]:
                          - link "Sachin" [ref=f2e301] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=196
                        - cell [ref=f2e302]:
                          - link "Gupta" [ref=f2e303] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=196
                        - cell [ref=f2e304]
                        - cell "--" [ref=f2e305]
                        - cell [ref=f2e306]:
                          - link:
                            - /url: javascript:InternalMailer(196,80,'email','Contacts','record_id');
                        - cell [ref=f2e307]
                        - cell "Administrator" [ref=f2e308]
                        - cell [ref=f2e309]:
                          - link "edit" [ref=f2e310] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=EditView&record=196&return_module=Contacts&return_action=index&parenttab=Marketing&return_viewname=7
                          - text: "|"
                          - link "del" [ref=f2e311] [cursor=pointer]:
                            - /url: javascript:confirmdelete("index.php%3Fmodule%3DContacts%26action%3DDelete%26record%3D196%26return_module%3DContacts%26return_action%3Dindex%26parenttab%3DMarketing%26return_viewname%3D7")
                      - row [ref=f2e312]:
                        - cell [ref=f2e313]:
                          - checkbox [ref=f2e314]
                        - cell "CON52" [ref=f2e315]
                        - cell [ref=f2e316]:
                          - link "Piyush" [ref=f2e317] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=197
                        - cell [ref=f2e318]:
                          - link "Verma" [ref=f2e319] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=197
                        - cell [ref=f2e320]
                        - cell "--" [ref=f2e321]
                        - cell [ref=f2e322]:
                          - link:
                            - /url: javascript:InternalMailer(197,80,'email','Contacts','record_id');
                        - cell [ref=f2e323]
                        - cell "Administrator" [ref=f2e324]
                        - cell [ref=f2e325]:
                          - link "edit" [ref=f2e326] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=EditView&record=197&return_module=Contacts&return_action=index&parenttab=Marketing&return_viewname=7
                          - text: "|"
                          - link "del" [ref=f2e327] [cursor=pointer]:
                            - /url: javascript:confirmdelete("index.php%3Fmodule%3DContacts%26action%3DDelete%26record%3D197%26return_module%3DContacts%26return_action%3Dindex%26parenttab%3DMarketing%26return_viewname%3D7")
                      - row [ref=f2e328]:
                        - cell [ref=f2e329]:
                          - checkbox [ref=f2e330]
                        - cell "CON54" [ref=f2e331]
                        - cell [ref=f2e332]:
                          - link "Piyush" [ref=f2e333] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=199
                        - cell [ref=f2e334]:
                          - link "Verma" [ref=f2e335] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=199
                        - cell [ref=f2e336]
                        - cell "--" [ref=f2e337]
                        - cell [ref=f2e338]:
                          - link:
                            - /url: javascript:InternalMailer(199,80,'email','Contacts','record_id');
                        - cell [ref=f2e339]
                        - cell "Administrator" [ref=f2e340]
                        - cell [ref=f2e341]:
                          - link "edit" [ref=f2e342] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=EditView&record=199&return_module=Contacts&return_action=index&parenttab=Marketing&return_viewname=7
                          - text: "|"
                          - link "del" [ref=f2e343] [cursor=pointer]:
                            - /url: javascript:confirmdelete("index.php%3Fmodule%3DContacts%26action%3DDelete%26record%3D199%26return_module%3DContacts%26return_action%3Dindex%26parenttab%3DMarketing%26return_viewname%3D7")
                      - row [ref=f2e344]:
                        - cell [ref=f2e345]:
                          - checkbox [ref=f2e346]
                        - cell "CON55" [ref=f2e347]
                        - cell "Contacts" [ref=f2e348]:
                          - link "Contacts":
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=204
                        - cell [ref=f2e349]:
                          - link "Vishika" [ref=f2e350] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=204
                        - cell [ref=f2e351]
                        - cell [ref=f2e352]:
                          - link "Tesla" [ref=f2e353] [cursor=pointer]:
                            - /url: index.php?module=Accounts&action=DetailView&record=203
                        - cell [ref=f2e354]:
                          - link:
                            - /url: javascript:InternalMailer(204,80,'email','Contacts','record_id');
                        - cell [ref=f2e355]
                        - cell "Administrator" [ref=f2e356]
                        - cell [ref=f2e357]:
                          - link "edit" [ref=f2e358] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=EditView&record=204&return_module=Contacts&return_action=index&parenttab=Marketing&return_viewname=7
                          - text: "|"
                          - link "del" [ref=f2e359] [cursor=pointer]:
                            - /url: javascript:confirmdelete("index.php%3Fmodule%3DContacts%26action%3DDelete%26record%3D204%26return_module%3DContacts%26return_action%3Dindex%26parenttab%3DMarketing%26return_viewname%3D7")
                      - row [ref=f2e360]:
                        - cell [ref=f2e361]:
                          - checkbox [ref=f2e362]
                        - cell "CON56" [ref=f2e363]
                        - cell "Contacts" [ref=f2e364]:
                          - link "Contacts":
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=206
                        - cell [ref=f2e365]:
                          - link "Vishika" [ref=f2e366] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=206
                        - cell [ref=f2e367]
                        - cell [ref=f2e368]:
                          - link "Tesla" [ref=f2e369] [cursor=pointer]:
                            - /url: index.php?module=Accounts&action=DetailView&record=203
                        - cell [ref=f2e370]:
                          - link:
                            - /url: javascript:InternalMailer(206,80,'email','Contacts','record_id');
                        - cell [ref=f2e371]
                        - cell "Administrator" [ref=f2e372]
                        - cell [ref=f2e373]:
                          - link "edit" [ref=f2e374] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=EditView&record=206&return_module=Contacts&return_action=index&parenttab=Marketing&return_viewname=7
                          - text: "|"
                          - link "del" [ref=f2e375] [cursor=pointer]:
                            - /url: javascript:confirmdelete("index.php%3Fmodule%3DContacts%26action%3DDelete%26record%3D206%26return_module%3DContacts%26return_action%3Dindex%26parenttab%3DMarketing%26return_viewname%3D7")
                      - row [ref=f2e376]:
                        - cell [ref=f2e377]:
                          - checkbox [ref=f2e378]
                        - cell "CON57" [ref=f2e379]
                        - cell [ref=f2e380]:
                          - link "Jay" [ref=f2e381] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=208
                        - cell [ref=f2e382]:
                          - link "Gupta" [ref=f2e383] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=208
                        - cell "Automation Testing" [ref=f2e384]
                        - cell [ref=f2e385]:
                          - link "Wipro" [ref=f2e386] [cursor=pointer]:
                            - /url: index.php?module=Accounts&action=DetailView&record=161
                        - cell [ref=f2e387]:
                          - link "userEmail7789@gmail.com" [ref=f2e388] [cursor=pointer]:
                            - /url: javascript:InternalMailer(208,80,'email','Contacts','record_id');
                        - cell "9559624063" [ref=f2e389]
                        - cell "Administrator" [ref=f2e390]
                        - cell [ref=f2e391]:
                          - link "edit" [ref=f2e392] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=EditView&record=208&return_module=Contacts&return_action=index&parenttab=Marketing&return_viewname=7
                          - text: "|"
                          - link "del" [ref=f2e393] [cursor=pointer]:
                            - /url: javascript:confirmdelete("index.php%3Fmodule%3DContacts%26action%3DDelete%26record%3D208%26return_module%3DContacts%26return_action%3Dindex%26parenttab%3DMarketing%26return_viewname%3D7")
                      - row [ref=f2e394]:
                        - cell [ref=f2e395]:
                          - checkbox [ref=f2e396]
                        - cell "CON58" [ref=f2e397]
                        - cell "Contacts" [ref=f2e398]:
                          - link "Contacts":
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=226
                        - cell [ref=f2e399]:
                          - link "Kashyap" [ref=f2e400] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=226
                        - cell [ref=f2e401]
                        - cell "--" [ref=f2e402]
                        - cell [ref=f2e403]:
                          - link:
                            - /url: javascript:InternalMailer(226,80,'email','Contacts','record_id');
                        - cell [ref=f2e404]
                        - cell "Administrator" [ref=f2e405]
                        - cell [ref=f2e406]:
                          - link "edit" [ref=f2e407] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=EditView&record=226&return_module=Contacts&return_action=index&parenttab=Marketing&return_viewname=7
                          - text: "|"
                          - link "del" [ref=f2e408] [cursor=pointer]:
                            - /url: javascript:confirmdelete("index.php%3Fmodule%3DContacts%26action%3DDelete%26record%3D226%26return_module%3DContacts%26return_action%3Dindex%26parenttab%3DMarketing%26return_viewname%3D7")
                      - row [ref=f2e409]:
                        - cell [ref=f2e410]:
                          - checkbox [ref=f2e411]
                        - cell "CON59" [ref=f2e412]
                        - cell [ref=f2e413]:
                          - link "Ritesh" [ref=f2e414] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=227
                        - cell [ref=f2e415]:
                          - link "Yadav" [ref=f2e416] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=227
                        - cell [ref=f2e417]
                        - cell [ref=f2e418]:
                          - link "Garments" [ref=f2e419] [cursor=pointer]:
                            - /url: index.php?module=Accounts&action=DetailView&record=143
                        - cell [ref=f2e420]:
                          - link:
                            - /url: javascript:InternalMailer(227,80,'email','Contacts','record_id');
                        - cell [ref=f2e421]
                        - cell "Administrator" [ref=f2e422]
                        - cell [ref=f2e423]:
                          - link "edit" [ref=f2e424] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=EditView&record=227&return_module=Contacts&return_action=index&parenttab=Marketing&return_viewname=7
                          - text: "|"
                          - link "del" [ref=f2e425] [cursor=pointer]:
                            - /url: javascript:confirmdelete("index.php%3Fmodule%3DContacts%26action%3DDelete%26record%3D227%26return_module%3DContacts%26return_action%3Dindex%26parenttab%3DMarketing%26return_viewname%3D7")
                      - row [ref=f2e426]:
                        - cell [ref=f2e427]:
                          - checkbox [ref=f2e428]
                        - cell "CON60" [ref=f2e429]
                        - cell [ref=f2e430]:
                          - link "Ritesh" [ref=f2e431] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=228
                        - cell [ref=f2e432]:
                          - link "Yadav" [ref=f2e433] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=228
                        - cell [ref=f2e434]
                        - cell [ref=f2e435]:
                          - link "Garments" [ref=f2e436] [cursor=pointer]:
                            - /url: index.php?module=Accounts&action=DetailView&record=143
                        - cell [ref=f2e437]:
                          - link:
                            - /url: javascript:InternalMailer(228,80,'email','Contacts','record_id');
                        - cell [ref=f2e438]
                        - cell "Administrator" [ref=f2e439]
                        - cell [ref=f2e440]:
                          - link "edit" [ref=f2e441] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=EditView&record=228&return_module=Contacts&return_action=index&parenttab=Marketing&return_viewname=7
                          - text: "|"
                          - link "del" [ref=f2e442] [cursor=pointer]:
                            - /url: javascript:confirmdelete("index.php%3Fmodule%3DContacts%26action%3DDelete%26record%3D228%26return_module%3DContacts%26return_action%3Dindex%26parenttab%3DMarketing%26return_viewname%3D7")
                      - row [ref=f2e443]:
                        - cell [ref=f2e444]:
                          - checkbox [ref=f2e445]
                        - cell "CON61" [ref=f2e446]
                        - cell [ref=f2e447]:
                          - link "Ritesh" [ref=f2e448] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=229
                        - cell [ref=f2e449]:
                          - link "Yadav" [ref=f2e450] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=229
                        - cell [ref=f2e451]
                        - cell [ref=f2e452]:
                          - link "Garments" [ref=f2e453] [cursor=pointer]:
                            - /url: index.php?module=Accounts&action=DetailView&record=143
                        - cell [ref=f2e454]:
                          - link:
                            - /url: javascript:InternalMailer(229,80,'email','Contacts','record_id');
                        - cell [ref=f2e455]
                        - cell "Administrator" [ref=f2e456]
                        - cell [ref=f2e457]:
                          - link "edit" [ref=f2e458] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=EditView&record=229&return_module=Contacts&return_action=index&parenttab=Marketing&return_viewname=7
                          - text: "|"
                          - link "del" [ref=f2e459] [cursor=pointer]:
                            - /url: javascript:confirmdelete("index.php%3Fmodule%3DContacts%26action%3DDelete%26record%3D229%26return_module%3DContacts%26return_action%3Dindex%26parenttab%3DMarketing%26return_viewname%3D7")
                      - row [ref=f2e460]:
                        - cell [ref=f2e461]:
                          - checkbox [ref=f2e462]
                        - cell "CON62" [ref=f2e463]
                        - cell [ref=f2e464]:
                          - link "Ritesh" [ref=f2e465] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=230
                        - cell [ref=f2e466]:
                          - link "Yadav" [ref=f2e467] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=230
                        - cell [ref=f2e468]
                        - cell [ref=f2e469]:
                          - link "Garments" [ref=f2e470] [cursor=pointer]:
                            - /url: index.php?module=Accounts&action=DetailView&record=143
                        - cell [ref=f2e471]:
                          - link:
                            - /url: javascript:InternalMailer(230,80,'email','Contacts','record_id');
                        - cell [ref=f2e472]
                        - cell "Administrator" [ref=f2e473]
                        - cell [ref=f2e474]:
                          - link "edit" [ref=f2e475] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=EditView&record=230&return_module=Contacts&return_action=index&parenttab=Marketing&return_viewname=7
                          - text: "|"
                          - link "del" [ref=f2e476] [cursor=pointer]:
                            - /url: javascript:confirmdelete("index.php%3Fmodule%3DContacts%26action%3DDelete%26record%3D230%26return_module%3DContacts%26return_action%3Dindex%26parenttab%3DMarketing%26return_viewname%3D7")
                      - row [ref=f2e477]:
                        - cell [ref=f2e478]:
                          - checkbox [ref=f2e479]
                        - cell "CON63" [ref=f2e480]
                        - cell [ref=f2e481]:
                          - link "Ritesh" [ref=f2e482] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=263
                        - cell [ref=f2e483]:
                          - link "Yadav" [ref=f2e484] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=263
                        - cell [ref=f2e485]
                        - cell [ref=f2e486]:
                          - link "Garments" [ref=f2e487] [cursor=pointer]:
                            - /url: index.php?module=Accounts&action=DetailView&record=143
                        - cell [ref=f2e488]:
                          - link:
                            - /url: javascript:InternalMailer(263,80,'email','Contacts','record_id');
                        - cell [ref=f2e489]
                        - cell "Administrator" [ref=f2e490]
                        - cell [ref=f2e491]:
                          - link "edit" [ref=f2e492] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=EditView&record=263&return_module=Contacts&return_action=index&parenttab=Marketing&return_viewname=7
                          - text: "|"
                          - link "del" [ref=f2e493] [cursor=pointer]:
                            - /url: javascript:confirmdelete("index.php%3Fmodule%3DContacts%26action%3DDelete%26record%3D263%26return_module%3DContacts%26return_action%3Dindex%26parenttab%3DMarketing%26return_viewname%3D7")
                      - row [ref=f2e494]:
                        - cell [ref=f2e495]:
                          - checkbox [ref=f2e496]
                        - cell "CON64" [ref=f2e497]
                        - cell [ref=f2e498]:
                          - link "Ritesh" [ref=f2e499] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=264
                        - cell [ref=f2e500]:
                          - link "Yadav" [ref=f2e501] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=264
                        - cell [ref=f2e502]
                        - cell [ref=f2e503]:
                          - link "Garments" [ref=f2e504] [cursor=pointer]:
                            - /url: index.php?module=Accounts&action=DetailView&record=143
                        - cell [ref=f2e505]:
                          - link:
                            - /url: javascript:InternalMailer(264,80,'email','Contacts','record_id');
                        - cell [ref=f2e506]
                        - cell "Administrator" [ref=f2e507]
                        - cell [ref=f2e508]:
                          - link "edit" [ref=f2e509] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=EditView&record=264&return_module=Contacts&return_action=index&parenttab=Marketing&return_viewname=7
                          - text: "|"
                          - link "del" [ref=f2e510] [cursor=pointer]:
                            - /url: javascript:confirmdelete("index.php%3Fmodule%3DContacts%26action%3DDelete%26record%3D264%26return_module%3DContacts%26return_action%3Dindex%26parenttab%3DMarketing%26return_viewname%3D7")
                      - row [ref=f2e511]:
                        - cell [ref=f2e512]:
                          - checkbox [ref=f2e513]
                        - cell "CON65" [ref=f2e514]
                        - cell [ref=f2e515]:
                          - link "Ritesh" [ref=f2e516] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=265
                        - cell [ref=f2e517]:
                          - link "Yadav" [ref=f2e518] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=265
                        - cell [ref=f2e519]
                        - cell [ref=f2e520]:
                          - link "Garments" [ref=f2e521] [cursor=pointer]:
                            - /url: index.php?module=Accounts&action=DetailView&record=143
                        - cell [ref=f2e522]:
                          - link:
                            - /url: javascript:InternalMailer(265,80,'email','Contacts','record_id');
                        - cell [ref=f2e523]
                        - cell "Administrator" [ref=f2e524]
                        - cell [ref=f2e525]:
                          - link "edit" [ref=f2e526] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=EditView&record=265&return_module=Contacts&return_action=index&parenttab=Marketing&return_viewname=7
                          - text: "|"
                          - link "del" [ref=f2e527] [cursor=pointer]:
                            - /url: javascript:confirmdelete("index.php%3Fmodule%3DContacts%26action%3DDelete%26record%3D265%26return_module%3DContacts%26return_action%3Dindex%26parenttab%3DMarketing%26return_viewname%3D7")
                      - row [ref=f2e528]:
                        - cell [ref=f2e529]:
                          - checkbox [ref=f2e530]
                        - cell "CON66" [ref=f2e531]
                        - cell [ref=f2e532]:
                          - link "Ritesh" [ref=f2e533] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=266
                        - cell [ref=f2e534]:
                          - link "Yadav" [ref=f2e535] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=266
                        - cell [ref=f2e536]
                        - cell [ref=f2e537]:
                          - link "Garments" [ref=f2e538] [cursor=pointer]:
                            - /url: index.php?module=Accounts&action=DetailView&record=143
                        - cell [ref=f2e539]:
                          - link:
                            - /url: javascript:InternalMailer(266,80,'email','Contacts','record_id');
                        - cell [ref=f2e540]
                        - cell "Administrator" [ref=f2e541]
                        - cell [ref=f2e542]:
                          - link "edit" [ref=f2e543] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=EditView&record=266&return_module=Contacts&return_action=index&parenttab=Marketing&return_viewname=7
                          - text: "|"
                          - link "del" [ref=f2e544] [cursor=pointer]:
                            - /url: javascript:confirmdelete("index.php%3Fmodule%3DContacts%26action%3DDelete%26record%3D266%26return_module%3DContacts%26return_action%3Dindex%26parenttab%3DMarketing%26return_viewname%3D7")
                      - row [ref=f2e545]:
                        - cell [ref=f2e546]:
                          - checkbox [ref=f2e547]
                        - cell "CON67" [ref=f2e548]
                        - cell [ref=f2e549]:
                          - link "Jay" [ref=f2e550] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=267
                        - cell [ref=f2e551]:
                          - link "Gupta" [ref=f2e552] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=267
                        - cell [ref=f2e553]
                        - cell [ref=f2e554]:
                          - link "Garments" [ref=f2e555] [cursor=pointer]:
                            - /url: index.php?module=Accounts&action=DetailView&record=143
                        - cell [ref=f2e556]:
                          - link:
                            - /url: javascript:InternalMailer(267,80,'email','Contacts','record_id');
                        - cell [ref=f2e557]
                        - cell "Administrator" [ref=f2e558]
                        - cell [ref=f2e559]:
                          - link "edit" [ref=f2e560] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=EditView&record=267&return_module=Contacts&return_action=index&parenttab=Marketing&return_viewname=7
                          - text: "|"
                          - link "del" [ref=f2e561] [cursor=pointer]:
                            - /url: javascript:confirmdelete("index.php%3Fmodule%3DContacts%26action%3DDelete%26record%3D267%26return_module%3DContacts%26return_action%3Dindex%26parenttab%3DMarketing%26return_viewname%3D7")
                      - row [ref=f2e562]:
                        - cell [ref=f2e563]:
                          - checkbox [ref=f2e564]
                        - cell "CON68" [ref=f2e565]
                        - cell "Contacts" [ref=f2e566]:
                          - link "Contacts":
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=313
                        - cell [ref=f2e567]:
                          - link "Gupta" [ref=f2e568] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=313
                        - cell [ref=f2e569]
                        - cell [ref=f2e570]:
                          - link "Gravity Automation Pvt. Ltd" [ref=f2e571] [cursor=pointer]:
                            - /url: index.php?module=Accounts&action=DetailView&record=312
                        - cell [ref=f2e572]:
                          - link:
                            - /url: javascript:InternalMailer(313,80,'email','Contacts','record_id');
                        - cell [ref=f2e573]
                        - cell "Administrator" [ref=f2e574]
                        - cell [ref=f2e575]:
                          - link "edit" [ref=f2e576] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=EditView&record=313&return_module=Contacts&return_action=index&parenttab=Marketing&return_viewname=7
                          - text: "|"
                          - link "del" [ref=f2e577] [cursor=pointer]:
                            - /url: javascript:confirmdelete("index.php%3Fmodule%3DContacts%26action%3DDelete%26record%3D313%26return_module%3DContacts%26return_action%3Dindex%26parenttab%3DMarketing%26return_viewname%3D7")
                      - row [ref=f2e578]:
                        - cell [ref=f2e579]:
                          - checkbox [ref=f2e580]
                        - cell "CON69" [ref=f2e581]
                        - cell "Contacts" [ref=f2e582]:
                          - link "Contacts":
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=363
                        - cell [ref=f2e583]:
                          - link "Yadav" [ref=f2e584] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=363
                        - cell [ref=f2e585]
                        - cell "--" [ref=f2e586]
                        - cell [ref=f2e587]:
                          - link:
                            - /url: javascript:InternalMailer(363,80,'email','Contacts','record_id');
                        - cell [ref=f2e588]
                        - cell "Administrator" [ref=f2e589]
                        - cell [ref=f2e590]:
                          - link "edit" [ref=f2e591] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=EditView&record=363&return_module=Contacts&return_action=index&parenttab=Marketing&return_viewname=7
                          - text: "|"
                          - link "del" [ref=f2e592] [cursor=pointer]:
                            - /url: javascript:confirmdelete("index.php%3Fmodule%3DContacts%26action%3DDelete%26record%3D363%26return_module%3DContacts%26return_action%3Dindex%26parenttab%3DMarketing%26return_viewname%3D7")
                      - row [ref=f2e593]:
                        - cell [ref=f2e594]:
                          - checkbox [ref=f2e595]
                        - cell "CON70" [ref=f2e596]
                        - cell "Contacts" [ref=f2e597]:
                          - link "Contacts":
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=364
                        - cell [ref=f2e598]:
                          - link "Yadav" [ref=f2e599] [cursor=pointer]:
                            - /url: index.php?module=Contacts&parenttab=Marketing&action=DetailView&record=364
                        - cell [ref=f2e600]
                        - cell "--" [ref=f2e601]
                        - cell [ref=f2e602]:
                          - link:
                            - /url: javascript:InternalMailer(364,80,'email','Contacts','record_id');
                        - cell [ref=f2e603]
                        - cell "Administrator" [ref=f2e604]
                        - cell [ref=f2e605]:
                          - link "edit" [ref=f2e606] [cursor=pointer]:
                            - /url: index.php?module=Contacts&action=EditView&record=364&return_module=Contacts&return_action=index&parenttab=Marketing&return_viewname=7
                          - text: "|"
                          - link "del" [ref=f2e607] [cursor=pointer]:
                            - /url: javascript:confirmdelete("index.php%3Fmodule%3DContacts%26action%3DDelete%26record%3D364%26return_module%3DContacts%26return_action%3Dindex%26parenttab%3DMarketing%26return_viewname%3D7")
                  - table [ref=f2e608]:
                    - rowgroup [ref=f2e609]:
                      - row [ref=f2e610]:
                        - cell [ref=f2e611]:
                          - button "Delete" [ref=f2e612]
                          - button "Mass Edit" [ref=f2e613]
                          - button "Send Mail" [ref=f2e614]
                          - button "Send SMS" [ref=f2e615]
                        - cell [ref=f2e616]:
                          - table [ref=f2e617]:
                            - rowgroup [ref=f2e618]:
                              - row [ref=f2e619]:
                                - cell [ref=f2e620]:
                                  - link "Create Mail Merge templates" [ref=f2e621] [cursor=pointer]:
                                    - /url: index.php?module=Settings&action=upload&tempModule=Contacts&parenttab=Settings
              - row [ref=f2e622]:
                - cell [ref=f2e623]:
                  - table [ref=f2e624]:
                    - rowgroup [ref=f2e625]:
                      - row [ref=f2e626]:
                        - cell "Showing Records 1 - 20 of 76" [ref=f2e627]
                        - cell [ref=f2e628]:
                          - table [ref=f2e629]:
                            - rowgroup [ref=f2e630]:
                              - row [ref=f2e631]:
                                - cell [ref=f2e632]:
                                  - textbox [ref=f2e635]: "1"
                                  - text: of 4
                                  - link "Next" [ref=f2e636] [cursor=pointer]:
                                    - /url: javascript:;
                                  - link "Last" [ref=f2e638] [cursor=pointer]:
                                    - /url: javascript:;
        - cell [ref=f2e640]
  - table [ref=f2e642]:
    - rowgroup [ref=f2e643]:
      - row [ref=f2e644]:
        - cell "Powered by vtiger CRM 5.4.0" [ref=f2e645]
        - cell [ref=f2e647]:
          - generic [ref=f2e648]:
            - text: © 2004-2026
            - link "vtiger.com" [ref=f2e649] [cursor=pointer]:
              - /url: http://www.vtiger.com
            - text: "|"
            - link "Read License" [ref=f2e650] [cursor=pointer]:
              - /url: javascript:mypopup()
            - text: "|"
            - link "Privacy Policy" [ref=f2e651] [cursor=pointer]:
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
> 39 |     await this.searchButton.click();
     |                             ^ TimeoutError: locator.click: Timeout 30000ms exceeded.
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
  53 |     if (contactData.organization) await this.page.locator('input[name="account_name"]').fill(contactData.organization);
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