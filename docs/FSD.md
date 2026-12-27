# Functional Specification Document

## Scope

The project report identifies two application roles, user and administrator. This document summarizes documented functions and adds portfolio acceptance criteria.

| ID | Function | Actor | Expected behavior |
|---|---|---|---|
| FR-01 | Login | Both | Valid credentials open the corresponding dashboard; invalid input produces an error |
| FR-02 | Submit report | User | Capture building, damage type, priority, description and photo as shown in the form |
| FR-03 | View reports | User | Display the user's report list, details and status |
| FR-04 | Dashboard | Both | Display report summaries by status |
| FR-05 | Record follow-up | Admin | Record report, technician, dates, description and repair photos |
| FR-06 | Update status | Admin | Save the recorded follow-up status |
| FR-07 | Reference data | Admin | Add and view buildings, offices, technicians and users |
| FR-08 | Export recap | Admin | Download an Excel recap for the selected month and year |
| FR-09 | Logout | Both | Return to the login page |

## Flow A: Submit report

1. User opens the report form.
2. User selects a building and completes the required fields.
3. The system validates the input.
4. The system saves the report and displays confirmation.
5. The user can view the report in the list.

If required information is missing, the form displays a validation message. The user can correct the input and submit again.

## Flow B: Record repair follow-up

1. Admin opens the incoming report list.
2. Admin selects a report and enters follow-up details.
3. The system stores the follow-up record.
4. Admin can review the recorded follow-up in the list.

Status transition rules should be confirmed with the process owner. The database diagram includes waiting, field survey, assigned, queued, in progress, completed and rejected labels.

## Acceptance criteria

**US-01** As a reporter, I want to submit a damage report so that the admin can follow up.

- Given complete required fields, submitting saves the report and makes it visible in the report list.
- Given an empty required field, submitting displays a validation message.

**US-02** As an admin, I want to record repair follow-up so that progress can be reviewed.

- A saved follow-up references a report and a technician.
- The saved details appear in the follow-up list.

## Open questions

Response time targets, availability targets and detailed status transition rules require confirmation. They are not established measurements in the report.
