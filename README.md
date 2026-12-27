# SI TOEKANG | Building Repair Coordination System

A System Analyst portfolio case study of a web application for coordinating building repair reports in the Surakarta City Government context. The 2025 student internship project brought reporting, follow-up records, status monitoring, and reporting summaries into one application.

**Role:** Team Lead & Full Stack Web Developer Intern  
**Focus:** Requirements analysis, process modeling, database design, functional testing  
**Stack:** Laravel, Filament, PHP, MySQL

## Project background

Manual reporting made it difficult to maintain consistent records and coordinate follow-up. The project team designed a web workflow for users to submit damage reports and for administrators to review reports, record repair activities, and produce summaries.

## My contribution

- Translated stakeholder needs into application workflows.
- Coordinated development activities and contributed to application features.
- Designed relational database structures for reporting and repair records.
- Supported the implementation using Laravel, Filament, PHP, and MySQL.

The application was developed collaboratively as a student internship project.

## Process overview

~~~mermaid
flowchart LR
  U[User submits report] --> V{Required fields complete?}
  V -- No --> R[Display validation message]
  R --> U
  V -- Yes --> S[Store report]
  S --> A[Admin reviews report]
  A --> F[Record repair follow-up]
  F --> T[Update recorded status]
  T --> M[User monitors status]
~~~

## Application previews

### Report submission

![Report submission form](assets/report-form.png)

### Admin dashboard

![Admin dashboard](assets/admin-dashboard.png)

Screenshots are cropped from the project report. Dashboard numbers are example application values and do not represent measured project impact.

## Interactive demo

[Open the interactive demo](https://hanindafn.github.io/si-toekang-system-analyst-portfolio/demo/)

Explore the admin and reporter workflows using simulated data. Create a report, record a repair follow-up, update its status, and watch the dashboard change. Changes exist only in page memory and reset on reload. See the [demo guide](demo/README.md) for local use and GitHub Pages publishing.

## Analysis deliverables

| Document | Contents |
|---|---|
| [Business Requirements](docs/BRD.md) | Problem, stakeholders, scope and business requirements |
| [Functional Specification](docs/FSD.md) | Functional requirements, workflows and acceptance criteria |
| [Process and Data Diagrams](docs/Process-and-Data-Diagrams.md) | Current and proposed processes, use cases and conceptual data model |
| [Functional Test Cases](docs/Functional-Test-Cases.md) | Reported black box scenarios and proposed additional cases |
| [Requirements Traceability](docs/Traceability.md) | Mapping between business needs, features and test cases |

## Development approach

The project report describes a Waterfall approach covering requirements analysis, design, implementation, testing, and maintenance. Requirements were informed by discussions with representatives of the relevant office and a review of maintenance documents.

## Validation and limitations

The internship report records successful black box testing for the scenarios it lists. No independent retest or formal user acceptance sign-off is claimed here. The report does not provide measured reductions in coordination time or error rates.

The BRD, FSD, identifiers, and traceability mapping in this repository were assembled for this portfolio from the project report and CV. Additional proposed scenarios are labeled as such. The conceptual diagrams may simplify implementation details.

## Repository structure

~~~text
assets/     Cropped application previews
docs/       System analysis documents
demo/       Interactive browser demo
README.md   Project case study
~~~

The application source and original internship report are outside this portfolio package. The case study can be read directly on GitHub without running the application.

## Credits

Project team members listed in the 2025 report are AMD, ASF, and Haninda Faisa Nurrofifah, with academic supervision by Fatah Y.. The report was prepared at Universitas Muhammadiyah Surakarta.
