# Functional Test Cases

The internship report records successful black box scenarios. The table summarizes selected scenarios from that report. Results are reported results and were not independently rerun for this portfolio.

| ID | Feature | Scenario | Expected result | Reported result |
|---|---|---|---|---|
| TC-01 | FR-01 | User login with valid input | User dashboard opens | Pass |
| TC-02 | FR-01 | Login with invalid input | Error message appears | Pass |
| TC-03 | FR-02 | Submit complete report | Report is saved and confirmation appears | Pass |
| TC-04 | FR-02 | Submit with required field empty | Validation message appears | Pass |
| TC-05 | FR-03 | Open report detail | Report detail appears | Pass |
| TC-06 | FR-03 | Open report list | Report list appears | Pass |
| TC-07 | FR-01 | Admin login with valid input | Admin dashboard opens | Pass |
| TC-08 | FR-05 | Save repair follow-up | Follow-up record is saved | Pass |
| TC-09 | FR-07 | Add reference data | Corresponding record is saved | Pass |
| TC-10 | FR-08 | Select month and year for recap | Excel file downloads | Pass |
| TC-11 | FR-09 | Log out | Login page appears | Pass |

## Proposed additional cases

These cases are suggestions for future validation and have not been executed.

| ID | Scenario | Proposed expectation | Status |
|---|---|---|---|
| AT-01 | End date before start date | Reject inconsistent dates if required by the agreed rule | Not run |
| AT-02 | Recap for a month without reports | Show an empty result or agreed message | Not run |
| AT-03 | Change follow-up status | Display the saved status in the report view | Not run |

## UAT record template

Record the scenario ID, related requirement, preconditions, steps, expected result, actual result, status, and user feedback. Formal UAT sign-off is not documented in the report.
