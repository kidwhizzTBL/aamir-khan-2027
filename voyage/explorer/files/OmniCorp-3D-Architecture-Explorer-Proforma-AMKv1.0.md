# 3D Architecture Explorer: Completed Proforma, OmniCorp

**Version:** AMKv1.0 · **Author:** Aamir Khan, CIO Advisory Enterprise Architect, Data and AI Architect · **Date:** 2026-12-28
**Companion file:** `OmniCorp-3D-Architecture-Explorer-AMKv1.0.html` (the working explorer, made from the data in this document)

> **OmniCorp is an invented company.** I made it to show what I can do, and the kind of work that I have done. No name, site, system, number or control in this document belongs to a real organisation. This document uses no private or sensitive data.

## 1. What this document is

This is the 3D Architecture Explorer Proforma (AMKv0.1), completed with example data. It records one organisation from the building to the business, in seven layers. The explorer reads the same data and shows it in 3D.

| Item | Number |
|---|---|
| Sites | 9 |
| Applications | 21 |
| Components (equipment, compute, data, integration) | 224 |
| Interfaces | 46 |
| Kinds of business data | 14 |
| Security zones | 9 |
| Security components | 77 |
| Network paths | 37 |
| Control matrix cells | 25 |
| Journeys | 8 |

## 2. Header and time

| Field | Value |
|---|---|
| Workload | OmniCorp, whole organisation |
| Source | OmniCorp example data. Fictional. |
| Today | 2026-12-28 |
| First record | 2024-01-01 |
| Hub site | Dubai data centre and head office |
| Version | AMKv1.0 |

### Milestones

| Date | Type | Status | Description |
|---|---|---|---|
| 2024-01-01 | First record | History | First record of the estate |
| 2024-05-01 | New | History | Lakehouse, step 1 |
| 2024-06-01 | New | History | Recovery centre opens in Abu Dhabi |
| 2024-11-01 | New | History | Orders move as events |
| 2025-05-01 | New | History | Singapore plant opens |
| 2025-09-01 | New | History | AI factory, step 1 |
| 2026-02-01 | New | History | A shop that never stops: second cloud region |
| 2027-06-30 | Stop | Plan | Old finance archive stops |
| 2027-09-30 | New | Plan | ERP moves to the cloud |
| 2028-03-31 | Stop | Plan | Treasury UNIX servers stop |

### Change steps

| Step | Start | End | Aim |
|---|---|---|---|
| Step 1: stop the old archive | 2027-01-01 | 2027-06-30 | Move old records, then switch off |
| Step 2: move the ERP | 2027-03-01 | 2027-09-30 | ERP to the cloud |
| Step 3: move treasury | 2027-10-01 | 2028-03-31 | Treasury to the payments ledger |

## 3. Sites (layer 1)

| Id | Name | City | Country | Latitude | Longitude | Kind | People | Components | Location basis |
|---|---|---|---|---|---|---|---|---|---|
| DXB1 | Dubai data centre and head office | Dubai | AE | 25.2 | 55.27 | dc | 850 | 55 | City centre only, never a street address. Fictional site. |
| AUH1 | Abu Dhabi recovery centre | Abu Dhabi | AE | 24.45 | 54.38 | dr | 20 | 18 | City centre only, never a street address. Fictional site. |
| LON1 | London flagship store | London | GB | 51.51 | -0.13 | store | 140 | 20 | City centre only, never a street address. Fictional site. |
| RUH1 | Riyadh logistics hub | Riyadh | SA | 24.71 | 46.68 | warehouse | 620 | 21 | City centre only, never a street address. Fictional site. |
| FRA1 | Frankfurt finance and treasury | Frankfurt | DE | 50.11 | 8.68 | office | 310 | 20 | City centre only, never a street address. Fictional site. |
| SIN1 | Singapore electric vehicle plant | Singapore | SG | 1.35 | 103.82 | plant | 480 | 24 | City centre only, never a street address. Fictional site. |
| EUC1 | Cloud region Europe | Central Germany | DE | 51.6 | 10.6 | cloud | 25 | 33 | Moved north on the map, so that it does not hide Frankfurt. |
| MEC1 | Cloud region Gulf | United Arab Emirates | AE | 23.7 | 53.4 | cloud | 20 | 19 | Moved south on the map, so that it does not hide Abu Dhabi. |
| SAAS | Software providers | Amsterdam | NL | 52.37 | 4.9 | cloud |  | 14 | City centre only, never a street address. Fictional site. |

## 4. Applications (layers 6 and 7)

| Code | Name | Business | Decision | Importance | Runs on | Owner | Time to recover | Data at risk | Users | Description |
|---|---|---|---|---|---|---|---|---|---|---|
| CH-01 | Mobile app | Shops and online | Keep | Critical | Cloud | Head of digital | 5 min | 0 | 1.2M shoppers | Shoppers buy, pay and see their points. |
| CH-02 | Web shop | Shops and online | Keep | Critical | Cloud | Head of digital | 5 min | 0 | 2.4M visits a month | The online shop for customers and guests. |
| CH-03 | Store tills | Shops and online | Keep | Critical | Edge | Head of stores | 15 min | 0 | 140 colleagues | Tills that continue to sell if the network stops. |
| CH-04 | Partner portal | Logistics, Electric vehicles | Keep | High | Cloud | Head of supply | 1 h | 15 min | 320 partners | Suppliers and dealers exchange orders and stock. |
| CH-05 | Staff copilot | AI and data, Group technology | Keep | Medium | Cloud | Head of AI | 4 h | 1 h | 1,900 colleagues | Colleagues ask questions and start work in chat. |
| APP-01 | Commerce platform | Shops and online | Keep | Critical | SaaS | Head of digital | 1 min | 5 s | All channels | Catalogue, basket, checkout and orders. |
| APP-02 | ERP | Finance and treasury, Logistics | Move | Critical | Hosted | Finance director | 1 h | 5 min | 1,450 colleagues | Finance, buying and stock value. It moves to the cloud in steps. |
| APP-03 | HR and payroll | People | Keep | High | SaaS | HR director | 4 h | 1 h | 2,445 colleagues | People, teams, time and pay. |
| APP-04 | Payments ledger | Finance and treasury | Keep | Critical | Cloud | Head of payments | 1 min | 0 | All channels | Takes each payment and records it one time. |
| APP-05 | AI agent hub | AI and data | Keep | High | Cloud | Head of AI | 30 min | 15 min | 1,900 colleagues | Agents that answer, check documents and suggest actions, inside limits. |
| APP-06 | Customer and loyalty | Shops and online | Keep | High | SaaS and cloud | Head of customer | 1 h | 15 min | 1.2M members | One customer record, points and consent. |
| APP-07 | Warehouse system | Logistics | Keep | Critical | Edge and cloud | Head of logistics | 15 min | 0 | 480 colleagues | Receives, picks and sends. It continues to work if the link stops. |
| APP-08 | Data and analytics platform | AI and data, Finance and treasury | Keep | High | Cloud | Head of data | 4 h | 1 h | 420 analysts | Trusted data for reports, forecasts and AI. |
| APP-09 | Fraud detection | Finance and treasury | Keep | Critical | Cloud | Head of risk | 1 min | 5 s | 24 analysts | Scores each payment before it is accepted. |
| APP-10 | Treasury settlement | Finance and treasury | Move | Critical | On premises | Group treasurer | 1 h | 5 min | 60 colleagues | Bank settlements on UNIX servers. It moves to the payments ledger. |
| APP-11 | Vehicle assembly control | Electric vehicles | Keep | Critical | Edge | Plant director | 10 min | 0 | 410 colleagues | Controls each step on the assembly line. |
| APP-12 | Old finance archive | Finance and treasury | Stop, 2027-06-30 | Medium | On premises | Finance director | 24 h | 24 h | 35 colleagues | Old records. The data moves to the lakehouse, then it stops. |
| APP-13 | Fleet and routes | Logistics | Keep | High | Cloud | Head of logistics | 1 h | 5 min | 130 drivers | Plans delivery routes and follows each vehicle. |
| APP-14 | E-invoicing gateway | Finance and treasury | Keep | High | Cloud | Tax manager | 4 h | 15 min | All companies | Sends invoices in the format that each tax authority needs. |
| APP-15 | Service desk | Group technology | Keep | Medium | SaaS | Head of service | 8 h | 4 h | 2,445 colleagues | Requests, incidents, changes and assets. |
| APP-16 | Vehicle design library | Electric vehicles | Move | High | On premises | Head of design | 8 h | 1 h | 95 engineers | Drawings and parts lists for each model. |

## 5. Components (layers 2 to 5)

Each component has a tag, not an address. This document contains no IP addresses, host names or serial numbers.

### Dubai data centre and head office

| Tag | Name | Layer | Role | Environment | Size | Runs on | Applications | Start | Stop |
|---|---|---|---|---|---|---|---|---|---|
| DXB1-L2-001 | Virtual server host 1 | L2 Equipment | Runs virtual servers | Production | 64 CPU, 1024 GB |  |  | 2024-01-01 |  |
| DXB1-L2-002 | Virtual server host 2 | L2 Equipment | Runs virtual servers | Production | 64 CPU, 1024 GB |  |  | 2024-01-01 |  |
| DXB1-L2-003 | Virtual server host 3 | L2 Equipment | Runs virtual servers | Production | 64 CPU, 1024 GB |  |  | 2024-01-01 |  |
| DXB1-L2-004 | Virtual server host 4 | L2 Equipment | Runs virtual servers | Production | 64 CPU, 1024 GB |  |  | 2024-01-01 |  |
| DXB1-L2-005 | Virtual server host 5 | L2 Equipment | Runs virtual servers | Production | 64 CPU, 1024 GB |  |  | 2024-01-01 |  |
| DXB1-L2-006 | Virtual server host 6 | L2 Equipment | Runs virtual servers | Production | 64 CPU, 1024 GB |  |  | 2024-01-01 |  |
| DXB1-L2-007 | Virtual server host 7 | L2 Equipment | Runs virtual servers | Production | 64 CPU, 1024 GB |  |  | 2025-03-01 |  |
| DXB1-L2-008 | Virtual server host 8 | L2 Equipment | Runs virtual servers | Production | 64 CPU, 1024 GB |  |  | 2025-03-01 |  |
| DXB1-L2-009 | Blade enclosure 1 | L2 Equipment | Compute for the ERP | Production | 448 CPU, 6144 GB |  |  | 2024-01-01 |  |
| DXB1-L2-010 | Blade enclosure 2 | L2 Equipment | Compute for the ERP | Production | 448 CPU, 6144 GB |  |  | 2024-01-01 |  |
| DXB1-L2-011 | Storage array A | L2 Equipment | Block storage, all flash | Production | 180 TB |  |  | 2024-01-01 |  |
| DXB1-L2-012 | Storage array B | L2 Equipment | Block storage, all flash | Production | 180 TB |  |  | 2024-01-01 |  |
| DXB1-L2-013 | Backup appliance | L2 Equipment | Copies data, and nobody can change the copy | Production | 400 TB |  |  | 2024-01-01 |  |
| DXB1-L2-014 | Perimeter firewall 1 | L2 Equipment | Checks all traffic at the edge | Production |  |  |  | 2024-01-01 |  |
| DXB1-L2-015 | Perimeter firewall 2 | L2 Equipment | Checks all traffic at the edge | Production |  |  |  | 2024-01-01 |  |
| DXB1-L2-016 | Site network router 1 | L2 Equipment | Two carriers, 10 Gbps | Production |  |  |  | 2024-09-01 |  |
| DXB1-L2-017 | Site network router 2 | L2 Equipment | Two carriers, 10 Gbps | Production |  |  |  | 2024-09-01 |  |
| DXB1-L2-018 | Key safe 1 | L2 Equipment | Keeps the master keys | Production |  |  |  | 2024-01-01 |  |
| DXB1-L2-019 | Key safe 2 | L2 Equipment | Keeps the master keys | Production |  |  |  | 2024-01-01 |  |
| DXB1-L3-001 | ERP application server 1 | L3 Compute | ERP application server | Production | 16 CPU, 128 GB | Blade enclosure 1 | ERP | 2024-01-01 |  |
| DXB1-L3-002 | ERP application server 2 | L3 Compute | ERP application server | Production | 16 CPU, 128 GB | Blade enclosure 2 | ERP | 2024-01-01 |  |
| DXB1-L3-003 | ERP application server 3 | L3 Compute | ERP application server | Production | 16 CPU, 128 GB | Blade enclosure 1 | ERP | 2024-01-01 |  |
| DXB1-L3-004 | ERP application server 4 | L3 Compute | ERP application server | Production | 16 CPU, 128 GB | Blade enclosure 2 | ERP | 2024-01-01 |  |
| DXB1-L3-005 | ERP application server 5 | L3 Compute | ERP application server | Production | 16 CPU, 128 GB | Blade enclosure 1 | ERP | 2024-01-01 |  |
| DXB1-L3-006 | ERP application server 6 | L3 Compute | ERP application server | Production | 16 CPU, 128 GB | Blade enclosure 2 | ERP | 2024-01-01 |  |
| DXB1-L3-007 | ERP test server 1 | L3 Compute | ERP test server | UAT | 8 CPU, 64 GB | Virtual server host 7 | ERP | 2025-03-01 |  |
| DXB1-L3-008 | ERP test server 2 | L3 Compute | ERP test server | UAT | 8 CPU, 64 GB | Virtual server host 8 | ERP | 2025-03-01 |  |
| DXB1-L3-009 | ERP test server 3 | L3 Compute | ERP test server | UAT | 8 CPU, 64 GB | Virtual server host 7 | ERP | 2025-03-01 |  |
| DXB1-L3-010 | ERP database server 1 | L3 Compute | ERP database server | Production | 48 CPU, 1024 GB | Blade enclosure 1 | ERP | 2024-01-01 |  |
| DXB1-L3-011 | ERP database server 2 | L3 Compute | ERP database server | Production | 48 CPU, 1024 GB | Blade enclosure 2 | ERP | 2024-01-01 |  |
| DXB1-L4-001 | ERP database | L4 Data | Finance, buying and stock value | Production | 22 TB | ERP database server 1 | ERP | 2024-01-01 |  |
| DXB1-L4-002 | ERP database, second copy | L4 Data | Takes over in the same building | Production | 22 TB | ERP database server 2 | ERP | 2024-01-01 |  |
| DXB1-L3-012 | Archive server 1 | L3 Compute | Archive server | Production | 4 CPU, 16 GB | Virtual server host 1 | Old finance archive | 2024-01-01 | 2027-06-30 |
| DXB1-L3-013 | Archive server 2 | L3 Compute | Archive server | Production | 4 CPU, 16 GB | Virtual server host 2 | Old finance archive | 2024-01-01 | 2027-06-30 |
| DXB1-L3-014 | Archive server 3 | L3 Compute | Archive server | Production | 4 CPU, 16 GB | Virtual server host 3 | Old finance archive | 2024-01-01 | 2027-06-30 |
| DXB1-L4-003 | Archive database | L4 Data | Old finance records | Production | 6 TB | Archive server 1 | Old finance archive | 2024-01-01 | 2027-06-30 |
| DXB1-L3-015 | Directory server 1 | L3 Compute | Directory server | Production | 4 CPU, 16 GB | Virtual server host 4 | Service desk, HR and payroll | 2024-01-01 |  |
| DXB1-L3-016 | Directory server 2 | L3 Compute | Directory server | Production | 4 CPU, 16 GB | Virtual server host 5 | Service desk, HR and payroll | 2024-01-01 |  |
| DXB1-L3-017 | File server 1 | L3 Compute | File server | Production | 4 CPU, 16 GB | Virtual server host 5 | Service desk | 2024-01-01 |  |
| DXB1-L3-018 | File server 2 | L3 Compute | File server | Production | 4 CPU, 16 GB | Virtual server host 6 | Service desk | 2024-01-01 |  |
| DXB1-L3-019 | Integration runtime 1 | L3 Compute | Integration runtime | Production | 8 CPU, 32 GB | Virtual server host 2 | ERP, Partner portal, E-invoicing gateway | 2024-01-01 |  |
| DXB1-L3-020 | Integration runtime 2 | L3 Compute | Integration runtime | Production | 8 CPU, 32 GB | Virtual server host 3 | ERP, Partner portal, E-invoicing gateway | 2024-01-01 |  |
| DXB1-L3-021 | Integration runtime 3 | L3 Compute | Integration runtime | Production | 8 CPU, 32 GB | Virtual server host 4 | ERP, Partner portal, E-invoicing gateway | 2024-01-01 |  |
| DXB1-L5-001 | Outbound integration agent | L5 Integration | Calls out only. Nothing calls in. | Production |  | Integration runtime 1 | ERP, Partner portal, E-invoicing gateway | 2024-01-01 |  |
| DXB1-L5-002 | Managed file transfer | L5 Integration | Moves signed and encrypted files | Production |  | Integration runtime 2 | ERP, Treasury settlement | 2024-01-01 |  |
| DXB1-L3-022 | Privileged access server 1 | L3 Compute | Privileged access server | Production | 4 CPU, 16 GB | Virtual server host 6 | Service desk | 2024-01-01 |  |
| DXB1-L3-023 | Privileged access server 2 | L3 Compute | Privileged access server | Production | 4 CPU, 16 GB | Virtual server host 7 | Service desk | 2024-01-01 |  |
| DXB1-L3-024 | Monitoring server 1 | L3 Compute | Monitoring server | Production | 8 CPU, 32 GB | Virtual server host 3 | Service desk | 2024-01-01 |  |
| DXB1-L3-025 | Monitoring server 2 | L3 Compute | Monitoring server | Production | 8 CPU, 32 GB | Virtual server host 4 | Service desk | 2024-01-01 |  |
| DXB1-L4-004 | Monitoring store | L4 Data | 30 days of measurements | Production | 3 TB | Monitoring server 1 | Service desk | 2024-01-01 |  |
| DXB1-L3-026 | Secure admin desktop 1 | L3 Compute | Secure admin desktop | Production | 4 CPU, 16 GB | Virtual server host 1 | Service desk | 2024-01-01 |  |
| DXB1-L3-027 | Secure admin desktop 2 | L3 Compute | Secure admin desktop | Production | 4 CPU, 16 GB | Virtual server host 2 | Service desk | 2024-01-01 |  |
| DXB1-L3-028 | AI laboratory server 1 | L3 Compute | AI laboratory server | Development | 32 CPU, 256 GB | Virtual server host 7 | AI agent hub | 2025-09-01 |  |
| DXB1-L3-029 | AI laboratory server 2 | L3 Compute | AI laboratory server | Development | 32 CPU, 256 GB | Virtual server host 8 | AI agent hub | 2025-09-01 |  |
| DXB1-L4-005 | AI laboratory store | L4 Data | Test data only. No personal data. | Development | 2 TB | AI laboratory server 1 | AI agent hub | 2025-09-01 |  |

### Abu Dhabi recovery centre

| Tag | Name | Layer | Role | Environment | Size | Runs on | Applications | Start | Stop |
|---|---|---|---|---|---|---|---|---|---|
| AUH1-L2-001 | Recovery host 1 | L2 Equipment | Runs the standby servers | DR | 64 CPU, 1024 GB |  |  | 2024-06-01 |  |
| AUH1-L2-002 | Recovery host 2 | L2 Equipment | Runs the standby servers | DR | 64 CPU, 1024 GB |  |  | 2024-06-01 |  |
| AUH1-L2-003 | Recovery host 3 | L2 Equipment | Runs the standby servers | DR | 64 CPU, 1024 GB |  |  | 2024-06-01 |  |
| AUH1-L2-004 | Recovery host 4 | L2 Equipment | Runs the standby servers | DR | 64 CPU, 1024 GB |  |  | 2024-06-01 |  |
| AUH1-L2-005 | Recovery storage array | L2 Equipment | A second copy of the storage | DR | 180 TB |  |  | 2024-06-01 |  |
| AUH1-L2-006 | Backup vault | L2 Equipment | Locked for 7 years. Off the network. | DR | 400 TB |  |  | 2025-01-15 |  |
| AUH1-L2-007 | Recovery firewall | L2 Equipment | Same rules as Dubai | DR |  |  |  | 2024-06-01 |  |
| AUH1-L3-001 | ERP standby server 1 | L3 Compute | ERP standby server | DR | 16 CPU, 128 GB | Recovery host 1 | ERP | 2024-06-01 |  |
| AUH1-L3-002 | ERP standby server 2 | L3 Compute | ERP standby server | DR | 16 CPU, 128 GB | Recovery host 2 | ERP | 2024-06-01 |  |
| AUH1-L3-003 | ERP standby server 3 | L3 Compute | ERP standby server | DR | 16 CPU, 128 GB | Recovery host 3 | ERP | 2024-06-01 |  |
| AUH1-L3-004 | ERP standby server 4 | L3 Compute | ERP standby server | DR | 16 CPU, 128 GB | Recovery host 4 | ERP | 2024-06-01 |  |
| AUH1-L3-005 | ERP standby database server | L3 Compute | ERP standby database server | DR | 48 CPU, 1024 GB | Recovery host 1 | ERP | 2024-06-01 |  |
| AUH1-L4-001 | ERP database, recovery copy | L4 Data | Less than 5 minutes behind | DR | 22 TB | ERP standby database server | ERP | 2024-06-01 |  |
| AUH1-L3-006 | Standby directory server | L3 Compute | Standby directory server | DR | 4 CPU, 16 GB | Recovery host 2 | Service desk, HR and payroll | 2024-06-01 |  |
| AUH1-L3-007 | Standby integration runtime | L3 Compute | Standby integration runtime | DR | 8 CPU, 32 GB | Recovery host 3 | ERP, Partner portal, E-invoicing gateway | 2024-06-01 |  |
| AUH1-L5-001 | Standby integration agent | L5 Integration | Starts if Dubai stops | DR |  | Standby integration runtime | ERP, Partner portal, E-invoicing gateway | 2024-06-01 |  |
| AUH1-L3-008 | Treasury recovery server | L3 Compute | Treasury recovery server | DR | 16 CPU, 128 GB | Recovery host 4 | Treasury settlement | 2024-06-01 |  |
| AUH1-L4-002 | Treasury database, recovery copy | L4 Data | Copied each minute | DR | 4 TB | Treasury recovery server | Treasury settlement | 2024-06-01 |  |

### London flagship store

| Tag | Name | Layer | Role | Environment | Size | Runs on | Applications | Start | Stop |
|---|---|---|---|---|---|---|---|---|---|
| LON1-L2-001 | Store edge server 1 | L2 Equipment | Runs the shop if the network stops | Production | 16 CPU, 128 GB |  |  | 2024-10-01 |  |
| LON1-L2-002 | Store edge server 2 | L2 Equipment | Runs the shop if the network stops | Production | 16 CPU, 128 GB |  |  | 2024-10-01 |  |
| LON1-L2-003 | Store router | L2 Equipment | Two carriers | Production |  |  |  | 2024-01-01 |  |
| LON1-L2-004 | Camera recorder | L2 Equipment | Kept for 30 days, then deleted | Production |  |  |  | 2024-01-01 |  |
| LON1-L3-001 | Store container node 1 | L3 Compute | Store container node | Production | 8 CPU, 64 GB | Store edge server 1 | Store tills, Warehouse system | 2024-10-01 |  |
| LON1-L3-002 | Store container node 2 | L3 Compute | Store container node | Production | 8 CPU, 64 GB | Store edge server 2 | Store tills, Warehouse system | 2024-10-01 |  |
| LON1-L3-003 | Till 1 | L3 Compute | Takes payments. Card data is encrypted in the reader. | Production | 2 CPU, 8 GB |  | Store tills | 2024-01-01 |  |
| LON1-L3-004 | Till 2 | L3 Compute | Takes payments. Card data is encrypted in the reader. | Production | 2 CPU, 8 GB |  | Store tills | 2024-01-01 |  |
| LON1-L3-005 | Till 3 | L3 Compute | Takes payments. Card data is encrypted in the reader. | Production | 2 CPU, 8 GB |  | Store tills | 2024-01-01 |  |
| LON1-L3-006 | Till 4 | L3 Compute | Takes payments. Card data is encrypted in the reader. | Production | 2 CPU, 8 GB |  | Store tills | 2024-01-01 |  |
| LON1-L3-007 | Till 5 | L3 Compute | Takes payments. Card data is encrypted in the reader. | Production | 2 CPU, 8 GB |  | Store tills | 2024-01-01 |  |
| LON1-L3-008 | Till 6 | L3 Compute | Takes payments. Card data is encrypted in the reader. | Production | 2 CPU, 8 GB |  | Store tills | 2024-01-01 |  |
| LON1-L3-009 | Till 7 | L3 Compute | Takes payments. Card data is encrypted in the reader. | Production | 2 CPU, 8 GB |  | Store tills | 2024-01-01 |  |
| LON1-L3-010 | Till 8 | L3 Compute | Takes payments. Card data is encrypted in the reader. | Production | 2 CPU, 8 GB |  | Store tills | 2024-01-01 |  |
| LON1-L3-011 | Till 9 | L3 Compute | Takes payments. Card data is encrypted in the reader. | Production | 2 CPU, 8 GB |  | Store tills | 2024-01-01 |  |
| LON1-L3-012 | Till 10 | L3 Compute | Takes payments. Card data is encrypted in the reader. | Production | 2 CPU, 8 GB |  | Store tills | 2024-01-01 |  |
| LON1-L3-013 | Till 11 | L3 Compute | Takes payments. Card data is encrypted in the reader. | Production | 2 CPU, 8 GB |  | Store tills | 2024-01-01 |  |
| LON1-L3-014 | Till 12 | L3 Compute | Takes payments. Card data is encrypted in the reader. | Production | 2 CPU, 8 GB |  | Store tills | 2024-01-01 |  |
| LON1-L4-001 | Store database | L4 Data | Sales wait here until the link is back | Production | 0.4 TB | Store container node 1 | Store tills | 2024-10-01 |  |
| LON1-L5-001 | Store sync service | L5 Integration | Sends sales and gets prices | Production |  | Store container node 2 | Store tills, Commerce platform | 2024-10-01 |  |

### Riyadh logistics hub

| Tag | Name | Layer | Role | Environment | Size | Runs on | Applications | Start | Stop |
|---|---|---|---|---|---|---|---|---|---|
| RUH1-L2-001 | Warehouse edge server 1 | L2 Equipment | Runs the warehouse if the network stops | Production | 32 CPU, 256 GB |  |  | 2024-08-01 |  |
| RUH1-L2-002 | Warehouse edge server 2 | L2 Equipment | Runs the warehouse if the network stops | Production | 32 CPU, 256 GB |  |  | 2024-08-01 |  |
| RUH1-L2-003 | Warehouse edge server 3 | L2 Equipment | Runs the warehouse if the network stops | Production | 32 CPU, 256 GB |  |  | 2024-08-01 |  |
| RUH1-L2-004 | Warehouse router | L2 Equipment | Two carriers | Production |  |  |  | 2024-01-01 |  |
| RUH1-L2-005 | Warehouse zone firewall | L2 Equipment | Keeps machines and offices apart | Production |  |  |  | 2024-01-01 |  |
| RUH1-L3-001 | Warehouse container node 1 | L3 Compute | Warehouse container node | Production | 16 CPU, 128 GB | Warehouse edge server 1 | Warehouse system, Fleet and routes | 2024-08-01 |  |
| RUH1-L3-002 | Warehouse container node 2 | L3 Compute | Warehouse container node | Production | 16 CPU, 128 GB | Warehouse edge server 2 | Warehouse system, Fleet and routes | 2024-08-01 |  |
| RUH1-L3-003 | Warehouse container node 3 | L3 Compute | Warehouse container node | Production | 16 CPU, 128 GB | Warehouse edge server 3 | Warehouse system, Fleet and routes | 2024-08-01 |  |
| RUH1-L3-004 | Warehouse application server 1 | L3 Compute | Warehouse application server | Production | 8 CPU, 64 GB | Warehouse edge server 1 | Warehouse system | 2024-01-01 |  |
| RUH1-L3-005 | Warehouse application server 2 | L3 Compute | Warehouse application server | Production | 8 CPU, 64 GB | Warehouse edge server 2 | Warehouse system | 2024-01-01 |  |
| RUH1-L3-006 | Warehouse application server 3 | L3 Compute | Warehouse application server | Production | 8 CPU, 64 GB | Warehouse edge server 3 | Warehouse system | 2024-01-01 |  |
| RUH1-L3-007 | Dock gate controller 1 | L3 Compute | Reads each pallet that goes in and out | Production | 2 CPU, 4 GB |  | Warehouse system | 2024-01-01 |  |
| RUH1-L3-008 | Dock gate controller 2 | L3 Compute | Reads each pallet that goes in and out | Production | 2 CPU, 4 GB |  | Warehouse system | 2024-01-01 |  |
| RUH1-L3-009 | Dock gate controller 3 | L3 Compute | Reads each pallet that goes in and out | Production | 2 CPU, 4 GB |  | Warehouse system | 2024-01-01 |  |
| RUH1-L3-010 | Dock gate controller 4 | L3 Compute | Reads each pallet that goes in and out | Production | 2 CPU, 4 GB |  | Warehouse system | 2024-01-01 |  |
| RUH1-L3-011 | Dock gate controller 5 | L3 Compute | Reads each pallet that goes in and out | Production | 2 CPU, 4 GB |  | Warehouse system | 2024-01-01 |  |
| RUH1-L3-012 | Dock gate controller 6 | L3 Compute | Reads each pallet that goes in and out | Production | 2 CPU, 4 GB |  | Warehouse system | 2024-01-01 |  |
| RUH1-L4-001 | Warehouse database | L4 Data | Stock and tasks | Production | 3 TB | Warehouse application server 1 | Warehouse system | 2024-01-01 |  |
| RUH1-L4-002 | Warehouse database, second copy | L4 Data | Takes over in the same building | Production | 3 TB | Warehouse application server 2 | Warehouse system | 2024-01-01 |  |
| RUH1-L5-001 | Change capture | L5 Integration | Sends each stock change as an event | Production |  | Warehouse container node 1 | Warehouse system, Commerce platform | 2025-02-01 |  |
| RUH1-L5-002 | Device message broker | L5 Integration | Messages from gates and vehicles | Production |  | Warehouse container node 2 | Warehouse system, Fleet and routes | 2025-02-01 |  |

### Frankfurt finance and treasury

| Tag | Name | Layer | Role | Environment | Size | Runs on | Applications | Start | Stop |
|---|---|---|---|---|---|---|---|---|---|
| FRA1-L2-001 | Power server 1 | L2 Equipment | Runs the treasury UNIX partitions | Production | 24 CPU, 1024 GB |  |  | 2024-01-01 |  |
| FRA1-L2-002 | Power server 2 | L2 Equipment | Runs the treasury UNIX partitions | Production | 24 CPU, 1024 GB |  |  | 2024-01-01 |  |
| FRA1-L2-003 | Office server host | L2 Equipment | Runs small office servers | Production | 32 CPU, 256 GB |  |  | 2024-01-01 |  |
| FRA1-L2-004 | Office router | L2 Equipment | Two carriers | Production |  |  |  | 2024-01-01 |  |
| FRA1-L3-001 | Treasury application partition 1 | L3 Compute | Treasury application partition | Production | 4 CPU, 64 GB | Power server 1 | Treasury settlement | 2024-01-01 | 2028-03-31 |
| FRA1-L3-002 | Treasury application partition 2 | L3 Compute | Treasury application partition | Production | 4 CPU, 64 GB | Power server 2 | Treasury settlement | 2024-01-01 | 2028-03-31 |
| FRA1-L3-003 | Treasury application partition 3 | L3 Compute | Treasury application partition | Production | 4 CPU, 64 GB | Power server 1 | Treasury settlement | 2024-01-01 | 2028-03-31 |
| FRA1-L3-004 | Treasury application partition 4 | L3 Compute | Treasury application partition | Production | 4 CPU, 64 GB | Power server 2 | Treasury settlement | 2024-01-01 | 2028-03-31 |
| FRA1-L3-005 | Treasury database partition 1 | L3 Compute | Treasury database partition | Production | 8 CPU, 256 GB | Power server 1 | Treasury settlement | 2024-01-01 | 2028-03-31 |
| FRA1-L3-006 | Treasury database partition 2 | L3 Compute | Treasury database partition | Production | 8 CPU, 256 GB | Power server 2 | Treasury settlement | 2024-01-01 | 2028-03-31 |
| FRA1-L3-007 | Network and storage partition 1 | L3 Compute | Network and storage partition | Production | 2 CPU, 8 GB | Power server 1 | Treasury settlement | 2024-01-01 | 2028-03-31 |
| FRA1-L3-008 | Network and storage partition 2 | L3 Compute | Network and storage partition | Production | 2 CPU, 8 GB | Power server 2 | Treasury settlement | 2024-01-01 | 2028-03-31 |
| FRA1-L3-009 | Treasury test partition 1 | L3 Compute | Treasury test partition | UAT | 2 CPU, 32 GB | Power server 1 | Treasury settlement | 2024-01-01 | 2028-03-31 |
| FRA1-L3-010 | Treasury test partition 2 | L3 Compute | Treasury test partition | UAT | 2 CPU, 32 GB | Power server 2 | Treasury settlement | 2024-01-01 | 2028-03-31 |
| FRA1-L4-001 | Treasury database | L4 Data | Settlements and bank balances | Production | 4 TB | Treasury database partition 1 | Treasury settlement | 2024-01-01 | 2028-03-31 |
| FRA1-L4-002 | Treasury database, cluster copy | L4 Data | Takes over if the first partition stops | Production | 4 TB | Treasury database partition 2 | Treasury settlement | 2024-01-01 | 2028-03-31 |
| FRA1-L3-011 | Bank message gateway 1 | L3 Compute | Bank message gateway | Production | 4 CPU, 32 GB | Office server host | Treasury settlement | 2024-01-01 |  |
| FRA1-L3-012 | Bank message gateway 2 | L3 Compute | Bank message gateway | Production | 4 CPU, 32 GB | Office server host | Treasury settlement | 2024-01-01 |  |
| FRA1-L5-001 | Bank messaging service | L5 Integration | Signed messages to and from banks | Production |  | Bank message gateway 1 | Treasury settlement | 2024-01-01 |  |
| FRA1-L5-002 | Message queue | L5 Integration | No message is lost if a system stops | Production |  | Treasury application partition 1 | Treasury settlement, Payments ledger | 2024-01-01 | 2028-03-31 |

### Singapore electric vehicle plant

| Tag | Name | Layer | Role | Environment | Size | Runs on | Applications | Start | Stop |
|---|---|---|---|---|---|---|---|---|---|
| SIN1-L2-001 | Plant edge server 1 | L2 Equipment | Runs the line if the network stops | Production | 32 CPU, 256 GB |  |  | 2025-05-01 |  |
| SIN1-L2-002 | Plant edge server 2 | L2 Equipment | Runs the line if the network stops | Production | 32 CPU, 256 GB |  |  | 2025-05-01 |  |
| SIN1-L2-003 | Plant edge server 3 | L2 Equipment | Runs the line if the network stops | Production | 32 CPU, 256 GB |  |  | 2025-05-01 |  |
| SIN1-L2-004 | Plant zone firewall | L2 Equipment | Keeps robots and offices apart | Production |  |  |  | 2025-05-01 |  |
| SIN1-L2-005 | Plant router | L2 Equipment | Two carriers | Production |  |  |  | 2025-05-01 |  |
| SIN1-L3-001 | Assembly control server 1 | L3 Compute | Assembly control server | Production | 8 CPU, 64 GB | Plant edge server 1 | Vehicle assembly control | 2025-05-01 |  |
| SIN1-L3-002 | Assembly control server 2 | L3 Compute | Assembly control server | Production | 8 CPU, 64 GB | Plant edge server 2 | Vehicle assembly control | 2025-05-01 |  |
| SIN1-L3-003 | Assembly control server 3 | L3 Compute | Assembly control server | Production | 8 CPU, 64 GB | Plant edge server 3 | Vehicle assembly control | 2025-05-01 |  |
| SIN1-L3-004 | Assembly control server 4 | L3 Compute | Assembly control server | Production | 8 CPU, 64 GB | Plant edge server 1 | Vehicle assembly control | 2025-05-01 |  |
| SIN1-L3-005 | Design library server 1 | L3 Compute | Design library server | Production | 16 CPU, 128 GB | Plant edge server 1 | Vehicle design library | 2025-05-01 |  |
| SIN1-L3-006 | Design library server 2 | L3 Compute | Design library server | Production | 16 CPU, 128 GB | Plant edge server 2 | Vehicle design library | 2025-05-01 |  |
| SIN1-L3-007 | Design library server 3 | L3 Compute | Design library server | Production | 16 CPU, 128 GB | Plant edge server 3 | Vehicle design library | 2025-05-01 |  |
| SIN1-L3-008 | Robot cell controller 1 | L3 Compute | Controls one step on the line | Production | 4 CPU, 16 GB |  | Vehicle assembly control | 2025-05-01 |  |
| SIN1-L3-009 | Robot cell controller 2 | L3 Compute | Controls one step on the line | Production | 4 CPU, 16 GB |  | Vehicle assembly control | 2025-05-01 |  |
| SIN1-L3-010 | Robot cell controller 3 | L3 Compute | Controls one step on the line | Production | 4 CPU, 16 GB |  | Vehicle assembly control | 2025-05-01 |  |
| SIN1-L3-011 | Robot cell controller 4 | L3 Compute | Controls one step on the line | Production | 4 CPU, 16 GB |  | Vehicle assembly control | 2025-05-01 |  |
| SIN1-L3-012 | Robot cell controller 5 | L3 Compute | Controls one step on the line | Production | 4 CPU, 16 GB |  | Vehicle assembly control | 2025-05-01 |  |
| SIN1-L3-013 | Robot cell controller 6 | L3 Compute | Controls one step on the line | Production | 4 CPU, 16 GB |  | Vehicle assembly control | 2025-05-01 |  |
| SIN1-L3-014 | Robot cell controller 7 | L3 Compute | Controls one step on the line | Production | 4 CPU, 16 GB |  | Vehicle assembly control | 2025-05-01 |  |
| SIN1-L3-015 | Robot cell controller 8 | L3 Compute | Controls one step on the line | Production | 4 CPU, 16 GB |  | Vehicle assembly control | 2025-05-01 |  |
| SIN1-L4-001 | Assembly database | L4 Data | Each part on each vehicle | Production | 5 TB | Assembly control server 1 | Vehicle assembly control | 2025-05-01 |  |
| SIN1-L4-002 | Machine history | L4 Data | One year of sensor data | Production | 9 TB | Assembly control server 2 | Vehicle assembly control | 2025-05-01 |  |
| SIN1-L4-003 | Design library store | L4 Data | Drawings and parts lists | Production | 14 TB | Design library server 1 | Vehicle design library | 2025-05-01 |  |
| SIN1-L5-001 | Plant message broker | L5 Integration | Machine messages, filtered at the edge | Production |  | Assembly control server 3 | Vehicle assembly control, Data and analytics platform | 2025-05-01 |  |

### Cloud region Europe

| Tag | Name | Layer | Role | Environment | Size | Runs on | Applications | Start | Stop |
|---|---|---|---|---|---|---|---|---|---|
| EUC1-L3-001 | Container node 1 | L3 Compute | Three zones, grows with demand | Production | 16 CPU, 64 GB |  | Web shop, Mobile app | 2024-01-01 |  |
| EUC1-L3-002 | Container node 2 | L3 Compute | Three zones, grows with demand | Production | 16 CPU, 64 GB |  | Partner portal, E-invoicing gateway | 2024-01-01 |  |
| EUC1-L3-003 | Container node 3 | L3 Compute | Three zones, grows with demand | Production | 16 CPU, 64 GB |  | Payments ledger, Fraud detection | 2024-01-01 |  |
| EUC1-L3-004 | Container node 4 | L3 Compute | Three zones, grows with demand | Production | 16 CPU, 64 GB |  | Web shop, Mobile app | 2024-01-01 |  |
| EUC1-L3-005 | Container node 5 | L3 Compute | Three zones, grows with demand | Production | 16 CPU, 64 GB |  | Partner portal, E-invoicing gateway | 2024-01-01 |  |
| EUC1-L3-006 | Container node 6 | L3 Compute | Three zones, grows with demand | Production | 16 CPU, 64 GB |  | Payments ledger, Fraud detection | 2024-01-01 |  |
| EUC1-L3-007 | Container node 7 | L3 Compute | Three zones, grows with demand | Production | 16 CPU, 64 GB |  | Web shop, Mobile app | 2025-11-15 |  |
| EUC1-L3-008 | Container node 8 | L3 Compute | Three zones, grows with demand | Production | 16 CPU, 64 GB |  | Partner portal, E-invoicing gateway | 2025-11-15 |  |
| EUC1-L3-009 | Container node 9 | L3 Compute | Three zones, grows with demand | Production | 16 CPU, 64 GB |  | Payments ledger, Fraud detection | 2025-11-15 |  |
| EUC1-L3-010 | Order events function | L3 Compute | Starts when an order arrives | Production |  |  | Web shop, Mobile app | 2024-11-01 |  |
| EUC1-L3-011 | Fraud score function | L3 Compute | Scores a payment in 40 ms | Production |  |  | Fraud detection | 2024-11-01 |  |
| EUC1-L3-012 | Invoice sender function | L3 Compute | Sends each invoice one time | Production |  |  | E-invoicing gateway | 2024-11-01 |  |
| EUC1-L3-013 | Picture resize function | L3 Compute | Makes small pictures | Production |  |  | Web shop | 2024-11-01 |  |
| EUC1-L3-014 | Analytics cluster 1 | L3 Compute | Prepares data each hour | Production | 64 CPU, 512 GB |  | Data and analytics platform | 2024-05-01 |  |
| EUC1-L3-015 | Analytics cluster 2 | L3 Compute | Prepares data each hour | Production | 64 CPU, 512 GB |  | Data and analytics platform | 2024-05-01 |  |
| EUC1-L3-016 | ERP cloud server 1 | L3 Compute | The new home of the ERP | Production | 48 CPU, 1024 GB |  | ERP | 2027-09-30 |  |
| EUC1-L3-017 | ERP cloud server 2 | L3 Compute | The new home of the ERP | Production | 48 CPU, 1024 GB |  | ERP | 2027-09-30 |  |
| EUC1-L4-001 | Payments database | L4 Data | Three zones. Loses less than 5 seconds. | Production | 18 TB | Container node 3 | Payments ledger, Fraud detection | 2024-01-01 |  |
| EUC1-L4-002 | Basket and session cache | L4 Data | Fast memory store | Production | 0.2 TB | Container node 1 | Web shop, Mobile app | 2024-01-01 |  |
| EUC1-L4-003 | Portal database | L4 Data | Partner orders and invoices | Production | 1.5 TB | Container node 2 | Partner portal, E-invoicing gateway | 2024-01-01 |  |
| EUC1-L4-004 | Lakehouse: raw data | L4 Data | Data as it arrives | Production | 140 TB | Analytics cluster 1 | Data and analytics platform | 2024-05-01 |  |
| EUC1-L4-005 | Lakehouse: checked data | L4 Data | Cleaned, matched and labelled | Production | 70 TB | Analytics cluster 1 | Data and analytics platform | 2024-05-01 |  |
| EUC1-L4-006 | Lakehouse: business data | L4 Data | Ready for reports and AI | Production | 30 TB | Analytics cluster 2 | Data and analytics platform, Customer and loyalty | 2024-05-01 |  |
| EUC1-L4-007 | Fraud feature store | L4 Data | What the model needs to know, in 5 ms | Production | 0.8 TB | Container node 3 | Fraud detection | 2025-06-01 |  |
| EUC1-L5-001 | API gateway | L5 Integration | Checks each call: who, what and how often | Production |  |  | Web shop, Mobile app, Partner portal, Payments ledger | 2024-01-01 |  |
| EUC1-L5-002 | Event stream | L5 Integration | Orders and stock move as events | Production |  |  | Commerce platform, ERP, Warehouse system, Data and analytics platform, Web shop | 2024-11-01 |  |
| EUC1-L5-003 | Event contracts | L5 Integration | Each event has an agreed shape | Production |  |  | Data and analytics platform, Commerce platform, ERP | 2024-11-01 |  |
| EUC1-L5-004 | Web firewall and content network | L5 Integration | 100 Gbps. Stops attacks at the edge. | Production |  |  | Web shop, Mobile app | 2024-01-01 |  |
| EUC1-L5-005 | Key management | L5 Integration | Our keys, not the provider’s | Production |  |  | Payments ledger, Data and analytics platform | 2024-01-01 |  |
| EUC1-L5-006 | Secrets vault | L5 Integration | Passwords for machines, changed each day | Production |  |  | Payments ledger, Partner portal, Web shop | 2024-01-01 |  |
| EUC1-L5-007 | Card token vault | L5 Integration | Changes card numbers into tokens | Production |  |  | Payments ledger, Fraud detection | 2024-01-01 |  |
| EUC1-L5-008 | Monitoring and logs | L5 Integration | Sends security logs to the SIEM | Production |  |  | Payments ledger, Web shop, Fraud detection | 2024-01-01 |  |
| EUC1-L5-009 | Data catalogue | L5 Integration | Owner, meaning and quality for each table | Production |  |  | Data and analytics platform | 2024-01-01 |  |

### Cloud region Gulf

| Tag | Name | Layer | Role | Environment | Size | Runs on | Applications | Start | Stop |
|---|---|---|---|---|---|---|---|---|---|
| MEC1-L3-001 | AI container node 1 | L3 Compute | Runs agents and tools | Production | 16 CPU, 64 GB |  | AI agent hub, Staff copilot | 2025-09-01 |  |
| MEC1-L3-002 | AI container node 2 | L3 Compute | Runs agents and tools | Production | 16 CPU, 64 GB |  | AI agent hub, Staff copilot | 2025-09-01 |  |
| MEC1-L3-003 | AI container node 3 | L3 Compute | Runs agents and tools | Production | 16 CPU, 64 GB |  | AI agent hub, Staff copilot | 2025-09-01 |  |
| MEC1-L3-004 | AI container node 4 | L3 Compute | Runs agents and tools | Production | 16 CPU, 64 GB |  | AI agent hub, Staff copilot | 2025-09-01 |  |
| MEC1-L3-005 | GPU node 1 | L3 Compute | Runs the models | Production | 32 CPU, 440 GB |  | AI agent hub | 2025-09-01 |  |
| MEC1-L3-006 | GPU node 2 | L3 Compute | Runs the models | Production | 32 CPU, 440 GB |  | AI agent hub | 2025-09-01 |  |
| MEC1-L3-007 | GPU node 3 | L3 Compute | Runs the models | Production | 32 CPU, 440 GB |  | AI agent hub | 2026-06-01 |  |
| MEC1-L3-008 | Standby container node 1 | L3 Compute | Starts in minutes if Europe stops | DR | 16 CPU, 64 GB |  | Payments ledger, Web shop, Mobile app | 2026-02-01 |  |
| MEC1-L3-009 | Standby container node 2 | L3 Compute | Starts in minutes if Europe stops | DR | 16 CPU, 64 GB |  | Payments ledger, Web shop, Mobile app | 2026-02-01 |  |
| MEC1-L3-010 | Route planning service | L3 Compute | Plans 900 stops in two minutes | Production | 16 CPU, 64 GB |  | Fleet and routes | 2025-10-01 |  |
| MEC1-L4-001 | Fleet database | L4 Data | Vehicles, stops and positions | Production | 1.1 TB | Route planning service | Fleet and routes | 2025-10-01 |  |
| MEC1-L4-002 | Vector store | L4 Data | 12 TB of meaning for the agents | Production | 12 TB | AI container node 1 | AI agent hub, Staff copilot | 2025-09-01 |  |
| MEC1-L4-003 | Agent action log | L4 Data | Each question, source and action. Kept for one year. | Production | 2 TB | AI container node 2 | AI agent hub, Staff copilot | 2025-09-01 |  |
| MEC1-L4-004 | Payments database, second region | L4 Data | Less than 5 seconds behind | DR | 18 TB | Standby container node 1 | Payments ledger | 2026-02-01 |  |
| MEC1-L5-001 | Tool router (MCP) | L5 Integration | Agents can use approved tools only | Production |  |  | AI agent hub, Staff copilot, ERP | 2025-09-01 |  |
| MEC1-L5-002 | AI guardrails | L5 Integration | Checks each question and each answer | Production |  |  | AI agent hub, Staff copilot | 2025-09-01 |  |
| MEC1-L5-003 | Model registry | L5 Integration | Which model, which version, who approved it | Production |  |  | AI agent hub, Fraud detection | 2025-09-01 |  |
| MEC1-L5-004 | Private model endpoint | L5 Integration | Models with no path to the public internet | Production |  |  | AI agent hub | 2025-09-01 |  |
| MEC1-L5-005 | Private link hub | L5 Integration | Connects the two clouds | Production |  |  | AI agent hub, Payments ledger | 2025-09-01 |  |

### Software providers

| Tag | Name | Layer | Role | Environment | Size | Runs on | Applications | Start | Stop |
|---|---|---|---|---|---|---|---|---|---|
| SAAS-L5-001 | Commerce tenant | L5 Integration | Two regions work at the same time | Production |  |  | Commerce platform | 2024-01-01 |  |
| SAAS-L3-001 | Commerce tenant compute | L3 Compute | Run by the provider | Production |  |  | Commerce platform | 2024-01-01 |  |
| SAAS-L4-001 | Commerce tenant data | L4 Data | Kept by the provider. A copy goes to our lakehouse. | Production |  | Commerce tenant compute | Commerce platform | 2024-01-01 |  |
| SAAS-L5-002 | Customer tenant | L5 Integration | Customer record, points and consent | Production |  |  | Customer and loyalty | 2024-01-01 |  |
| SAAS-L3-002 | Customer tenant compute | L3 Compute | Run by the provider | Production |  |  | Customer and loyalty | 2024-01-01 |  |
| SAAS-L4-002 | Customer tenant data | L4 Data | Kept by the provider. A copy goes to our lakehouse. | Production |  | Customer tenant compute | Customer and loyalty | 2024-01-01 |  |
| SAAS-L5-003 | HR tenant | L5 Integration | People, teams and pay | Production |  |  | HR and payroll | 2024-01-01 |  |
| SAAS-L3-003 | HR tenant compute | L3 Compute | Run by the provider | Production |  |  | HR and payroll | 2024-01-01 |  |
| SAAS-L4-003 | HR tenant data | L4 Data | Kept by the provider. A copy goes to our lakehouse. | Production |  | HR tenant compute | HR and payroll | 2024-01-01 |  |
| SAAS-L5-004 | Service desk tenant | L5 Integration | Requests and incidents | Production |  |  | Service desk | 2024-01-01 |  |
| SAAS-L3-004 | Service desk tenant compute | L3 Compute | Run by the provider | Production |  |  | Service desk | 2024-01-01 |  |
| SAAS-L4-004 | Service desk tenant data | L4 Data | Kept by the provider. A copy goes to our lakehouse. | Production |  | Service desk tenant compute | Service desk | 2024-01-01 |  |
| SAAS-L5-005 | Identity provider | L5 Integration | One sign-in with a second check | Production |  |  | HR and payroll, Staff copilot, Partner portal, Commerce platform | 2024-01-01 |  |
| SAAS-L5-006 | Data loss prevention | L5 Integration | Stops personal data that tries to leave | Production |  |  | Customer and loyalty, HR and payroll, Staff copilot | 2024-01-01 |  |

## 6. Business data

| Name | Group | Class | Owner | Master system | Records | Kept for | Rules | Description |
|---|---|---|---|---|---|---|---|---|
| Customer record | Customer | Personal data | Head of customer | Customer and loyalty | 1.2M | While active, plus 2 years | GDPR, UAE PDPL | Name, contact, consent and points. |
| Orders and returns | Sales | Confidential | Head of digital | Commerce platform | 9.6M a year | 7 years | ISO 27001 | What was ordered, paid, sent and returned. |
| Payments and tokens | Finance | Card data | Head of payments | Payments ledger | 11M a year | 7 years. Tokens only. | PCI DSS, ISO 27001 | Each payment, with a token and not a card number. |
| Stock position | Logistics | Internal | Head of logistics | Warehouse system | 410,000 items | 2 years | ISO 27001 | How many, where, and when they move. |
| People and teams | People | Restricted | HR director | HR and payroll | 2,445 | Employment, plus 7 years | GDPR, UAE PDPL | Job, team, manager and access. |
| Company knowledge | AI | Confidential | Head of AI | AI agent hub | 2.1M passages | Rebuilt each night | EU AI Act, ISO 42001 | Approved documents, changed into meaning for the agents. |
| Products and prices | Sales | Internal | Head of digital | ERP | 86,000 | While on sale, plus 3 years | ISO 27001 | Name, picture, price and tax. |
| Finance postings | Finance | Confidential | Finance director | ERP | 48M a year | 10 years | ISO 27001 | The entries that make the accounts. |
| Suppliers and purchase orders | Logistics | Confidential | Head of supply | ERP | 3,100 suppliers | 10 years | ISO 27001 | Who we buy from, and what we agreed. |
| Tax invoices | Finance | Confidential | Tax manager | E-invoicing gateway | 6.2M a year | 10 years | UAE and KSA e-invoicing | Invoices in the format of each tax authority. |
| Vehicle and machine data | Vehicles | Internal | Plant director | Vehicle assembly control | 900M readings a day | 1 year in detail | IEC 62443 | Each part, each step and each sensor. |
| Bank settlements | Finance | Restricted | Group treasurer | Treasury settlement | 190,000 a year | 10 years | SWIFT CSP, ISO 27001 | Money that moves between banks. |
| Fraud scores | Finance | Restricted | Head of risk | Fraud detection | 11M a year | 18 months | PCI DSS, EU AI Act | How probable it is that a payment is false, and why. |
| Security events | Technology | Restricted | Head of security | Service desk | 2.4 TB a day | 1 year | ISO 27001, NIST 800-207 | Who did what, where and when. |

## 7. Interfaces

| Number | From | To | Purpose | Carries | Pattern | Protocol | Through | Time limit | Volume | Sign-in | Checks |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IF-001 | Mobile app | Commerce platform | Browse, basket and checkout | Orders and returns | API | GraphQL over HTTPS | API gateway | 300 ms | 42 calls a second | Token (OAuth 2.0) and mutual TLS | Web firewall, API gateway |
| IF-002 | Web shop | Commerce platform | Browse, basket and checkout | Orders and returns | API | REST and content network | API gateway | 300 ms | 95 calls a second | Token (OAuth 2.0) and mutual TLS | Web firewall, API gateway |
| IF-003 | Store tills | Commerce platform | Store sales and returns | Orders and returns | Local | Store sync, waits if the link stops | Store sync service | 2 s | 3 sales a second | Device certificate | Zone rules, Hub firewall |
| IF-004 | Commerce platform | ERP | Orders to the ERP | Orders and returns | Event | Kafka, Avro | Event stream | 250 ms | 26,000 a day | Client certificate and topic rights | Event contract, Hub firewall |
| IF-005 | Commerce platform | Payments ledger | Pay for the order | Payments and tokens | API | REST, mutual TLS | API gateway | 120 ms | 30,000 a day | Token (OAuth 2.0) and mutual TLS | API gateway, Token vault |
| IF-006 | Warehouse system | Commerce platform | Stock to the shop | Stock position | Event | Kafka, change capture | Event stream | 500 ms | 1.1M a day | Client certificate and topic rights | Event contract |
| IF-007 | AI agent hub | ERP | Agent suggests a purchase order | Suppliers and purchase orders | Tool call | MCP, JSON-RPC | Tool router (MCP) | 800 ms | 400 a day | Agent identity, for one task only | Guardrails, Tool router, Human approval |
| IF-008 | HR and payroll | Customer and loyalty | Staff benefits and discounts | People and teams | Batch | OData, secure file | Integration platform | 5 s | 1 a day | Service identity, changed each day | Data loss prevention |
| IF-009 | Store tills | Payments ledger | Card payments in the store | Payments and tokens | API | REST, card reader encryption | API gateway | 400 ms | 4,100 a day | Token (OAuth 2.0) and mutual TLS | Encrypted reader, Token vault |
| IF-010 | Mobile app | Payments ledger | Wallet payments | Payments and tokens | API | REST, mutual TLS | API gateway | 200 ms | 12,000 a day | Token (OAuth 2.0) and mutual TLS | API gateway, Token vault |
| IF-011 | Payments ledger | Fraud detection | Score this payment | Fraud scores | API | gRPC inside the platform | Service mesh | 40 ms | 30,000 a day | Token (OAuth 2.0) and mutual TLS | Service identity |
| IF-012 | Fraud detection | Payments ledger | Accept, check or stop | Fraud scores | API | gRPC inside the platform | Service mesh | 40 ms | 30,000 a day | Token (OAuth 2.0) and mutual TLS | Service identity |
| IF-013 | Payments ledger | ERP | Settlement postings | Finance postings | Event | Kafka, Avro | Event stream | 1 s | 30,000 a day | Client certificate and topic rights | Event contract |
| IF-014 | Payments ledger | Treasury settlement | Settlement files for the banks | Bank settlements | File | Signed file | Managed file transfer | 15 min | 4 a day | Signed file and SSH key | Signature check, Hub firewall |
| IF-015 | Treasury settlement | ERP | Bank balances and fees | Bank settlements | Batch | Message queue | Message queue | 5 min | 24 a day | Service identity, changed each day | Queue rights |
| IF-016 | ERP | Commerce platform | Products and prices | Products and prices | Event | Kafka, Avro | Event stream | 2 s | 9,000 a day | Client certificate and topic rights | Event contract |
| IF-017 | ERP | Store tills | Prices to the stores | Products and prices | Local | Store sync | Store sync service | 60 s | 9,000 a day | Device certificate | Zone rules |
| IF-018 | ERP | Warehouse system | Goods to expect | Suppliers and purchase orders | Event | Kafka, Avro | Event stream | 2 s | 1,900 a day | Client certificate and topic rights | Event contract |
| IF-019 | Warehouse system | ERP | Goods in and goods out | Stock position | Event | Kafka, Avro | Event stream | 2 s | 64,000 a day | Client certificate and topic rights | Event contract |
| IF-020 | Warehouse system | Fleet and routes | Parcels ready to go | Orders and returns | Event | Device broker | Event stream | 1 s | 21,000 a day | Client certificate and topic rights | Zone rules |
| IF-021 | Fleet and routes | Commerce platform | Where is my parcel? | Orders and returns | API | REST | API gateway | 300 ms | 180,000 a day | Token (OAuth 2.0) and mutual TLS | API gateway |
| IF-022 | Fleet and routes | Mobile app | Delivery messages | Orders and returns | Event | Push message | Event stream | 2 s | 60,000 a day | Client certificate and topic rights | Consent check |
| IF-023 | Partner portal | ERP | Supplier orders and stock | Suppliers and purchase orders | API | REST, OpenAPI | API gateway | 500 ms | 5,200 a day | Token (OAuth 2.0) and mutual TLS | Web firewall, API gateway |
| IF-024 | ERP | Partner portal | Purchase orders to suppliers | Suppliers and purchase orders | API | REST | Integration platform | 1 s | 1,900 a day | Token (OAuth 2.0) and mutual TLS | Outbound list |
| IF-025 | Partner portal | Vehicle design library | Dealer parts questions | Vehicle and machine data | API | REST | API gateway | 800 ms | 600 a day | Token (OAuth 2.0) and mutual TLS | API gateway |
| IF-026 | Vehicle design library | Vehicle assembly control | Drawings and parts lists to the line | Vehicle and machine data | File | Signed file | Managed file transfer | 10 min | 35 a day | Signed file and SSH key | Plant zone firewall |
| IF-027 | Vehicle assembly control | ERP | Vehicles built, parts used | Stock position | Event | Kafka, Avro | Event stream | 5 s | 4,400 a day | Client certificate and topic rights | Plant zone firewall |
| IF-028 | Vehicle assembly control | Data and analytics platform | Machine readings | Vehicle and machine data | Event | Device broker | Event stream | 10 s | 900M a day, filtered to 6M | Client certificate and topic rights | Plant zone firewall |
| IF-029 | Commerce platform | Customer and loyalty | Customer and consent | Customer record | Event | Kafka, change capture | Event stream | 1 s | 75,000 a day | Client certificate and topic rights | Data loss prevention |
| IF-030 | Customer and loyalty | Commerce platform | Points and offers | Customer record | API | REST | API gateway | 200 ms | 110,000 a day | Token (OAuth 2.0) and mutual TLS | API gateway |
| IF-031 | Customer and loyalty | Mobile app | My points | Customer record | API | GraphQL over HTTPS | API gateway | 200 ms | 90,000 a day | Token (OAuth 2.0) and mutual TLS | Web firewall, API gateway |
| IF-032 | Commerce platform | Data and analytics platform | Orders for analysis | Orders and returns | Event | Kafka | Event stream | 5 s | 1.3M a day | Client certificate and topic rights | Event contract |
| IF-033 | ERP | Data and analytics platform | Finance extracts | Finance postings | Batch | Hourly change load | Integration platform | 1 h | 24 a day | Service identity, changed each day | Hub firewall |
| IF-034 | Customer and loyalty | Data and analytics platform | Customers, with names hidden | Customer record | Batch | Daily load, masked | Integration platform | 4 h | 1 a day | Service identity, changed each day | Masking, Data loss prevention |
| IF-035 | HR and payroll | Data and analytics platform | Headcount only | People and teams | Batch | Daily load, masked | Integration platform | 4 h | 1 a day | Service identity, changed each day | Masking |
| IF-036 | Data and analytics platform | AI agent hub | Approved facts for the agents | Company knowledge | Batch | Nightly index | Data catalogue | 6 h | 1 a night | Service identity, changed each day | Catalogue approval, Guardrails |
| IF-037 | Data and analytics platform | Fraud detection | Features for the fraud model | Fraud scores | Batch | Feature load | Feature store | 1 h | 24 a day | Service identity, changed each day | Model registry |
| IF-038 | Staff copilot | AI agent hub | A colleague asks a question | Company knowledge | API | MCP, secure web socket | Guardrails | 2 s | 14,000 a day | Token (OAuth 2.0) and mutual TLS | Sign-in, Guardrails |
| IF-039 | AI agent hub | Service desk | Agent opens a request | Security events | Tool call | MCP, JSON-RPC | Tool router (MCP) | 1 s | 700 a day | Agent identity, for one task only | Guardrails, Tool router |
| IF-040 | AI agent hub | Data and analytics platform | Agent looks for a number | Company knowledge | Tool call | MCP, read only | Tool router (MCP) | 1.5 s | 6,100 a day | Agent identity, for one task only | Guardrails, Row rights |
| IF-041 | HR and payroll | AI agent hub | Who can see what | People and teams | Batch | SCIM, daily changes | Identity provider | 24 h | 1 a day | Service identity, changed each day | Identity provider |
| IF-042 | HR and payroll | Service desk | New starters and leavers | People and teams | API | SCIM | Identity provider | 5 min | 30 a day | Token (OAuth 2.0) and mutual TLS | Identity provider |
| IF-043 | ERP | E-invoicing gateway | Invoices to send | Tax invoices | API | REST | Integration platform | 2 s | 17,000 a day | Token (OAuth 2.0) and mutual TLS | Outbound list |
| IF-044 | E-invoicing gateway | ERP | Accepted by the tax authority | Tax invoices | API | REST | Integration platform | 5 s | 17,000 a day | Token (OAuth 2.0) and mutual TLS | Outbound list |
| IF-045 | E-invoicing gateway | Data and analytics platform | Tax reports | Tax invoices | Batch | Daily load | Integration platform | 4 h | 1 a day | Service identity, changed each day | Hub firewall |
| IF-046 | Old finance archive | Data and analytics platform | Old records, moved one time | Finance postings | File | Encrypted bulk copy | Managed file transfer | Project | 6 TB in total | Signed file and SSH key | Signature check |

All interfaces use TLS 1.3 in motion and AES-256 at rest.

## 8. Security zones

Badges: **I** identity, **N** network, **D** data, **R** respond.

| Id | Name | What is in it | Inside | Badges | Status | Note |
|---|---|---|---|---|---|---|
| users | People | Colleagues · contractors |  |  | In use | Everyone who needs access. 2,445 colleagues and 160 contractors. |
| sse | Secure access edge | Checks each person and device |  | I N | In use | Nobody connects to the network. People connect to one application at a time. |
| onprem | Own sites | Dubai · Abu Dhabi · London · Riyadh · Frankfurt · Singapore |  | R | In use | Six sites. Traffic for the cloud leaves through the network edge. |
| op-edge | Network edge | Two carriers · firewalls | Own sites |  | In use |  |
| op-apps | Applications | ERP · tills · warehouse · plant | Own sites |  | In use |  |
| op-data | Data and integration | Databases · agent · UNIX | Own sites |  | In use |  |
| op-sec | Security on site | Directory · privileged access · devices | Own sites | I D | In use |  |
| circuits | Private links | Two circuits · one backup |  |  | In use | Three paths. Each one uses a different building and carrier. |
| cloud | Cloud Europe: hub and services | Hub and spokes · three zones |  | N D R | In use | Each packet goes through the hub. Services sit in spokes, and spokes cannot talk to each other directly. |
| cl-hub | Hub network | Gateway · firewall · admin door | Cloud Europe: hub and services |  | In use |  |
| cl-apps | Application spoke | Shop services · payments · events | Cloud Europe: hub and services |  | In use |  |
| cl-data | Data spoke | Databases · lakehouse · keys | Cloud Europe: hub and services | D | In use |  |
| gulf | Cloud Gulf: AI and recovery | Agents · models · second region |  | I D | In use | The AI services stay in the Gulf region. This region also takes over the shop if Europe stops. |
| saas | Software providers | Commerce · customer · HR · service desk |  |  | In use | The provider runs the servers. OmniCorp controls identity, data and logs. |
| external | Internet, customers and partners | One front door · one way out |  | N | In use | All public traffic comes in through the web firewall. All traffic to partners goes out through one list. |
| secops | Security operations | Identity · detection · response · backup |  | I R | In use | The same team and tools protect each environment, all day and all night. |

## 9. Security components

| Id | Name | Purpose | Zone | Kind | Applications | Badges | Status | Note |
|---|---|---|---|---|---|---|---|---|
| u:staff | Colleagues | Managed devices | People | users |  |  | In use | 2,445 people. Each device has disk encryption and endpoint protection. |
| u:remote | Remote colleagues | Away from the office | People | users |  |  | In use |  |
| u:contract | Contractors | Own devices | People | users |  |  | In use | They see the application in a browser. No data goes to the device. |
| e:ztna | Private access | One application at a time | Secure access edge | sase |  | I N | In use | Checks the person, the device and the place for each session. |
| e:swg | Web gateway | Web, software and data rules | Secure access edge | sase |  | N D | In use | Stops unsafe sites and stops personal data that tries to leave. |
| op:sites | Six sites | Shops, offices, plant, warehouse | Network edge | site |  |  | In use |  |
| op:sdwan | Site network | Two carriers, 10 Gbps | Network edge | gateway |  | N | In use | If one carrier stops, the other one takes over in less than one second. |
| op:ngfw | Perimeter firewall | Two, in a pair | Network edge | firewall |  | N R | In use |  |
| op:otfw | Plant and warehouse firewall | Machines apart from offices | Network edge | firewall |  | N | In use | Machines can send readings out. Offices cannot send commands in. |
| op:nac | Device check | Unknown devices get no network | Network edge | control |  | I | In use |  |
| op:erp | ERP | Dubai, copy in Abu Dhabi | Applications | app | ERP, Old finance archive |  | In use |  |
| op:wms | Warehouse system | Riyadh and store edge | Applications | app | Warehouse system |  | In use |  |
| op:till | Store tills | London edge | Applications | app | Store tills |  | In use |  |
| op:mes | Vehicle assembly control | Singapore edge | Applications | app | Vehicle assembly control |  | In use |  |
| op:plm | Vehicle design library | Singapore | Applications | app | Vehicle design library |  | In use |  |
| op:treas | Treasury | Frankfurt, on UNIX | Applications | app | Treasury settlement |  | In use | Planned to move to the payments ledger by March 2028. |
| op:db | Site databases | Encrypted disks | Data and integration | data |  | D | In use |  |
| op:agent | Integration agent | Calls out only | Data and integration | service |  | N | In use | No door is open to the internet. The agent makes each connection from the inside. |
| op:mft | File transfer | Signed and encrypted | Data and integration | service |  | D | In use |  |
| op:sw | Bank messaging | Two people approve each file | Data and integration | service |  | I D | In use |  |
| op:dir | Directory | People and servers on site | Security on site | directory |  | I | In use |  |
| op:pam | Privileged access | Admin rights for one hour | Security on site | control |  | I | In use | No permanent administrators. Each session is recorded. |
| op:edr | Endpoint protection | All servers and laptops | Security on site | control |  | R | In use |  |
| op:hsm | Key safes | Master keys never leave | Security on site | control |  | D | In use |  |
| op:dlp | Data labels | Finds and labels sensitive files | Security on site | control |  | D | In use |  |
| op:patch | Update service | Critical updates in 72 hours | Security on site | control |  | R | In use |  |
| c:pc1 | Private circuit 1 | 10 Gbps | Private links | circuit |  |  | In use |  |
| c:pc2 | Private circuit 2 | 10 Gbps, other carrier | Private links | circuit |  |  | In use |  |
| c:ipsec | Encrypted backup link | Over the internet | Private links | circuit |  |  | In use |  |
| cl:gw | Circuit gateway | Ends the private links | Hub network | gateway |  | N | In use |  |
| cl:fw | Hub firewall | Checks each packet | Hub network | firewall |  | N R | In use | 1,140 rules. Each rule has an owner and an end date. |
| cl:ztna | Private access connector | Meets the access edge | Hub network | gateway |  |  | In use |  |
| cl:bastion | Admin door | Recorded, one hour | Hub network | control |  | I | In use |  |
| cl:apigw | API gateway | Who, what and how often | Application spoke | gateway |  | I N | In use |  |
| cl:web | Web and mobile services | Three zones | Application spoke | app | Web shop, Mobile app, Partner portal |  | In use |  |
| cl:pay | Payments ledger | Own network, own keys | Application spoke | app | Payments ledger | D | In use | The only place that sees card tokens. Card numbers never arrive here. |
| cl:fraud | Fraud detection | 40 ms for each payment | Application spoke | app | Fraud detection |  | In use |  |
| cl:kafka | Event stream | Two regions | Application spoke | service |  | N | In use | 1.9 billion events a month. Each topic has an owner and an agreed shape. |
| cl:ipaas | Integration platform | Batches, partners, tax | Application spoke | service | E-invoicing gateway |  | In use |  |
| cl:odb | Live databases | 18 TB, three zones | Data spoke | data |  | D | In use |  |
| cl:lake | Lakehouse | 240 TB in three steps | Data spoke | data | Data and analytics platform | D | In use |  |
| cl:kms | Key management | OmniCorp keeps the keys | Data spoke | control |  | D | In use |  |
| cl:vault | Secrets vault | New passwords each day | Data spoke | control |  | D | In use |  |
| cl:token | Card token vault | Card numbers become tokens | Data spoke | control |  | D | In use |  |
| cl:cat | Data catalogue | Owner and meaning for each table | Data spoke | control |  | D | In use |  |
| g:gw | Private link hub | Joins the two clouds | Cloud Gulf: AI and recovery | gateway |  | N | In use |  |
| g:agent | AI agent hub | Agents with limits | Cloud Gulf: AI and recovery | app | AI agent hub, Staff copilot |  | In use | 14 agents. Each one has an owner, a purpose and a list of tools. |
| g:guard | AI guardrails | Each question, each answer | Cloud Gulf: AI and recovery | control |  | D | In use | Stops unsafe questions, hidden instructions, and answers without a source. |
| g:mcp | Tool router | Approved tools only | Cloud Gulf: AI and recovery | gateway |  | I N | In use |  |
| g:oai | Private models | No path to the internet | Cloud Gulf: AI and recovery | service |  | N | In use |  |
| g:vec | Vector store | 12 TB of meaning | Cloud Gulf: AI and recovery | data |  | D | In use |  |
| g:reg | Model registry | Who approved which model | Cloud Gulf: AI and recovery | control |  | I | In use |  |
| g:fleet | Fleet and routes | 900 stops in two minutes | Cloud Gulf: AI and recovery | app | Fleet and routes |  | In use |  |
| g:sby | Standby shop and payments | Starts in minutes | Cloud Gulf: AI and recovery | app |  |  | In use |  |
| g:dbr | Database copy | Less than 5 seconds behind | Cloud Gulf: AI and recovery | data |  | D | In use |  |
| s:com | Commerce platform | Two regions at the same time | Software providers | app | Commerce platform |  | In use |  |
| s:crm | Customer and loyalty | Personal data | Software providers | app | Customer and loyalty | D | In use |  |
| s:hr | HR and payroll | Restricted data | Software providers | app | HR and payroll | D | In use |  |
| s:itsm | Service desk | Requests and incidents | Software providers | app | Service desk |  | In use |  |
| s:sspm | Provider check | Settings, each day | Software providers | control |  | R | In use |  |
| s:dlp | Data loss prevention | Stops personal data that leaves | Software providers | control |  | D | In use |  |
| s:bkp | Provider data copy | Our own copy, each night | Software providers | control |  | D | Planned | Planned for 2027. Today, only the HR and customer data have this copy. |
| x:cust | Customers | Phone, laptop and store | Internet, customers and partners | users |  |  | In use |  |
| x:internet | Internet | Public network | Internet, customers and partners | internet |  |  | In use |  |
| x:waf | Web firewall | 100 Gbps, stops bots and floods | Internet, customers and partners | firewall |  | N R | In use |  |
| x:partner | Suppliers and dealers | 320 companies | Internet, customers and partners | users |  |  | In use |  |
| x:bank | Banks and card schemes | Payment partners | Internet, customers and partners | app |  |  | In use |  |
| x:tax | Tax authorities | E-invoices | Internet, customers and partners | app |  |  | In use |  |
| x:egress | One way out | List of approved addresses | Internet, customers and partners | control |  | N | In use | A server can call 212 approved addresses. All other calls stop here. |
| x:mail | Email protection | Checks links and files | Internet, customers and partners | control |  | R | In use |  |
| sec:idp | One sign-in | Second check for everyone | Security operations | identity |  | I | In use |  |
| sec:siem | Security events | 2.4 TB a day | Security operations | siem |  | R | In use |  |
| sec:soar | Automatic response | First action in 90 seconds | Security operations | control |  | R | In use |  |
| sec:cspm | Cloud settings check | Each hour | Security operations | control |  | R | In use |  |
| sec:vuln | Weakness scan | Each week, each server | Security operations | control |  | R | In use |  |
| sec:backup | Backup vault | Locked for 7 years | Security operations | data |  | D | In use |  |
| sec:team | Security team | All day, all night | Security operations | users |  |  | In use |  |

## 10. Network paths

| Id | Name | Path | Two-way | Status | Note |
|---|---|---|---|---|---|
| l:nac | Sites to the site network | Six sites → Device check → Site network | Yes | In use | Each device is checked before it gets an address. |
| l:edge | Site network to the firewall | Site network → Perimeter firewall | Yes | In use |  |
| l:ot | Machines to the site network | Vehicle assembly control → Plant and warehouse firewall → Site network | No | In use | One way: readings go out, and commands do not come in. |
| l:wh | Warehouse to the site network | Warehouse system → Plant and warehouse firewall | Yes | In use |  |
| l:pc1 | Private circuit 1 to the hub | Perimeter firewall → Private circuit 1 → Circuit gateway | Yes | In use | The normal path. 10 Gbps, encrypted. |
| l:pc2 | Private circuit 2 to the hub | Perimeter firewall → Private circuit 2 → Circuit gateway | Yes | In use | The other half of the traffic. Each circuit can carry all of it. |
| l:vpn | Encrypted backup link | Perimeter firewall → Encrypted backup link → Private link hub | Yes | In use | Tested each quarter. Used only if both circuits stop. |
| l:gwfw | Gateway to the hub firewall | Circuit gateway → Hub firewall | Yes | In use |  |
| l:fwapp | Hub firewall to the application spoke | Hub firewall → API gateway | Yes | In use |  |
| l:fwdata | Hub firewall to the data spoke | Hub firewall → Live databases | Yes | In use |  |
| l:gulf | Private link between the clouds | Circuit gateway → Private link hub | Yes | In use | Both clouds, with no public internet between them. |
| l:zt1 | Remote colleague to private access | Remote colleagues → Private access | Yes | In use |  |
| l:zt2 | Contractor to private access | Contractors → Private access | Yes | In use |  |
| l:swg | Colleagues to the web gateway | Colleagues → Web gateway | Yes | In use |  |
| l:zthub | Private access to the hub | Private access → Private access connector → Hub firewall | Yes | In use |  |
| l:swgsaas | Web gateway to the software providers | Web gateway → One way out → HR and payroll | Yes | In use |  |
| l:cust | Customers to the web firewall | Customers → Internet → Web firewall | Yes | In use |  |
| l:wafapi | Web firewall to the API gateway | Web firewall → API gateway | Yes | In use |  |
| l:part | Partners to the web firewall | Suppliers and dealers → Internet | Yes | In use |  |
| l:apiweb | API gateway to web services | API gateway → Web and mobile services | Yes | In use |  |
| l:apipay | API gateway to payments | API gateway → Payments ledger | Yes | In use | Only three services can call payments. |
| l:payfr | Payments to fraud detection | Payments ledger → Fraud detection | Yes | In use |  |
| l:paydb | Payments to the live database | Payments ledger → Live databases | Yes | In use |  |
| l:tok | Payments to the token vault | Payments ledger → Card token vault | Yes | In use |  |
| l:ipegr | Integration platform to the way out | Integration platform → One way out | No | In use |  |
| l:bank | Way out to banks | One way out → Banks and card schemes | Yes | In use |  |
| l:tax | Way out to tax authorities | One way out → Tax authorities | Yes | In use |  |
| l:saas | Way out to the software providers | One way out → Commerce platform | Yes | In use |  |
| l:agt | Integration agent to the platform | Integration agent → Private circuit 2 → Integration platform | No | In use |  |
| l:ai1 | Link hub to the agents | Private link hub → AI agent hub | Yes | In use |  |
| l:ai2 | Agents to the guardrails and tools | AI agent hub → AI guardrails → Tool router | Yes | In use |  |
| l:ai3 | Agents to the private models | AI agent hub → Private models | Yes | In use |  |
| l:ai4 | Agents to the vector store | AI agent hub → Vector store | Yes | In use |  |
| l:rep | Database copy between regions | Live databases → Database copy | No | In use | Less than 5 seconds behind. |
| l:bkp | Copies to the backup vault | Site databases → Backup vault | No | In use |  |
| l:bkp2 | Cloud copies to the backup vault | Lakehouse → Backup vault | No | In use |  |
| l:sbkp | Provider data to our own copy | Customer and loyalty → Provider data copy → Backup vault | No | Planned |  |

## 11. Control matrix

| Control | Question | Own sites | Cloud Europe | Cloud Gulf, AI | Software providers | Front door |
|---|---|---|---|---|---|---|
| Workloads | What runs here | **ERP, tills, warehouse, plant.** Six business systems on own sites. (In use) | **Shop, payments, data.** Three zones. Grows with demand. (In use) | **14 agents, private models.** The second region is here too. (In use) | **Four provider services.** Commerce, customer, HR and service desk. (In use) | **Customers and partners.** 1.2M shoppers and 320 companies. (In use) |
| Identity and access | Who can connect | **Rights for one hour.** No permanent administrators. Unknown devices get no network. (In use) | **Tokens and the admin door.** People and services prove who they are. (In use) | **An identity for each agent.** Each agent has one owner and one purpose. (In use) | **One sign-in.** Leavers lose access in five minutes. (In use) | **Customer sign-in.** Passkeys for shoppers. Certificates for partners. (In use) |
| Network | How traffic flows | **Two carriers, zones apart.** Machines, shops and offices are in different zones. (In use) | **Hub and spokes.** Each packet goes through one firewall. (In use) | **No path to the internet.** Models are on private links. (In use) | **One way out.** Only from approved addresses. (In use) | **One door in, one way out.** Web firewall in. Approved list out. (In use) |
| Data protection | What is protected | **Encrypted, labelled, copied.** Keys stay in the safes. Copies are locked for 7 years. (In use) | **Own keys, card tokens.** Card numbers become tokens before they arrive. (In use) | **Guardrails and sources.** An answer without a source is stopped. (In use) | **Copy for all providers.** Two of four are complete. The others are planned for 2027. (Planned) | **Encrypted in motion.** TLS 1.3 on each connection. (In use) |
| Detect and respond | How threats are found | **Endpoint protection.** All servers send events to the security team. (In use) | **Settings check each hour.** A wrong setting is corrected in 15 minutes. (In use) | **Each action is recorded.** Kept for one year. (In use) | **Provider logs.** Commerce sends all logs. The other three are to confirm. (To confirm) | **Attack and email checks.** Bots, floods, links and files. (In use) |

## 12. Logs and sign-in

| Type | Component | What it sends | Status |
|---|---|---|---|
| Security log | Perimeter firewall | Perimeter firewall events | In use |
| Security log | Endpoint protection | Endpoint alerts | In use |
| Security log | Privileged access | Recorded admin sessions | In use |
| Security log | Hub firewall | Hub firewall events | In use |
| Security log | API gateway | API calls that failed | In use |
| Security log | Key management | Each use of a key | In use |
| Security log | Web firewall | Attacks at the front door | In use |
| Security log | AI guardrails | Questions and answers that were stopped | In use |
| Security log | Tool router | Each tool call by an agent | In use |
| Security log | Provider check | Changes to provider settings | In use |
| Security log | One sign-in | Each sign-in | In use |
| Security log | Plant and warehouse firewall | Plant and warehouse alerts | In use |
| Security log | Data loss prevention | Data that tried to leave | In use |
| Sign-in | Private access | Sign-in and second check for private access | In use |
| Sign-in | API gateway | Tokens for people and services | In use |
| Sign-in | Commerce platform | One sign-in for commerce | In use |
| Sign-in | Customer and loyalty | One sign-in for customer data | In use |
| Sign-in | HR and payroll | One sign-in, and the source of joiners and leavers | In use |
| Sign-in | Service desk | One sign-in for the service desk | In use |
| Sign-in | Tool router | An identity for each agent | In use |
| Sign-in | Directory | Copies people to the site directory | In use |
| Sign-in | Admin door | Admin rights for one hour | In use |

## 13. Journeys

### A customer pays for an order

1. **Customers.** A customer pays with a phone.
2. **Web firewall.** The web firewall removes bots and attacks.
3. **API gateway.** The API gateway checks the token and the speed of calls.
4. **Payments ledger.** The payments ledger receives a token, not a card number.
5. **Fraud detection.** Fraud detection gives a score in 40 ms.
6. **Live databases.** The payment is saved in three zones.

### A colleague works from home

1. **Remote colleagues.** A colleague opens the ERP at home.
2. **Private access.** Private access checks the person, the device and the place.
3. **Private access connector.** The session goes to one application, not to the network.
4. **Hub firewall.** The hub firewall applies the rules.
5. **API gateway.** The colleague sees only the permitted functions.

### An AI agent suggests an order

1. **AI agent hub.** A colleague asks: “Do we need more stock?”
2. **AI guardrails.** The guardrails check the question.
3. **Tool router.** The tool router permits two tools: read stock, suggest order.
4. **Private link hub.** The call goes through a private link.
5. **Circuit gateway.** It arrives in the hub.
6. **Hub firewall.** The hub firewall sees who calls and why.
7. **Perimeter firewall.** The perimeter firewall lets this one call in.
8. **ERP.** The ERP saves a suggestion. A person approves it.

### A robot sends a reading

1. **Vehicle assembly control.** A robot arm sends its temperature.
2. **Plant and warehouse firewall.** The plant firewall lets readings out and nothing in.
3. **Site network.** The site network selects the best carrier.
4. **Perimeter firewall.** The perimeter firewall checks it.
5. **Circuit gateway.** It arrives through the private circuit.
6. **Event stream.** It becomes an event.
7. **Lakehouse.** The lakehouse uses it to predict repairs.

### An invoice goes to the tax authority

1. **ERP.** The ERP makes an invoice.
2. **Integration agent.** The agent calls out. No door is open.
3. **Integration platform.** The platform changes the format and signs it.
4. **One way out.** The address is on the approved list.
5. **Tax authorities.** The authority accepts it in seconds.

### The European cloud stops

1. **Live databases.** Each payment is copied to the Gulf region.
2. **Database copy.** The copy is less than 5 seconds behind.
3. **Standby shop and payments.** The standby services start in minutes.
4. **Web firewall.** The front door sends customers to the Gulf region.
5. **Customers.** The customer sees one slow page, and then the shop.

### How the security team sees everything

See section 12.

### One sign-in for everything

See section 12.

## 14. Routes between zones

| From and to | Links | Status | How |
|---|---|---|---|
| Own sites and Cloud Europe: hub and services | Private circuit 1 to the hub, Private circuit 2 to the hub, Gateway to the hub firewall, Hub firewall to the application spoke | In use | Site network, private circuit, gateway, hub firewall, then the spoke. |
| Own sites and Cloud Gulf: AI and recovery | Private circuit 1 to the hub, Private link between the clouds, Link hub to the agents | In use | Private circuit to the hub, then the private link between the clouds. |
| Own sites and Software providers | Integration agent to the platform, Integration platform to the way out, Way out to the software providers | In use | The agent calls out, and the platform uses the one way out. |
| Own sites and Internet, customers and partners | Integration agent to the platform, Integration platform to the way out | In use | The agent calls out. The address must be on the list. |
| Cloud Europe: hub and services and Cloud Gulf: AI and recovery | Private link between the clouds, Link hub to the agents | In use | A private link. It never uses the internet. |
| Cloud Europe: hub and services and Software providers | Integration platform to the way out, Way out to the software providers | In use | Through the one way out, to an approved address. |
| Cloud Europe: hub and services and Internet, customers and partners | Web firewall to the API gateway, Integration platform to the way out | In use | In through the web firewall. Out through the approved list. |
| Cloud Gulf: AI and recovery and Software providers | Private link between the clouds, Integration platform to the way out, Way out to the software providers | In use | Private link to the hub, then the one way out. |
| Cloud Gulf: AI and recovery and Internet, customers and partners | Private link between the clouds, Integration platform to the way out | In use | Private link to the hub, then the one way out. |

## 15. Rules and standards

| Standard | Aim | Components in scope |
|---|---|---|
| PCI DSS 4.0 | Protects card data. Card numbers become tokens at the reader. | Payments ledger, Card token vault, Key management, Fraud detection, Live databases, Web firewall, Store tills, Key safes, Security events |
| GDPR and UAE PDPL | Protects personal data. People can see, correct and delete it. | Customer and loyalty, HR and payroll, Data loss prevention, Data labels, Data catalogue, Lakehouse, One sign-in, Provider data copy |
| EU AI Act and ISO 42001 | Safe AI. Each agent has an owner, a purpose, a source and a limit. | AI agent hub, AI guardrails, Tool router, Model registry, Private models, Vector store, Fraud detection |
| Zero trust, NIST 800-207 | No automatic trust. Each person and service proves who it is, each time. | Private access, Web gateway, One sign-in, Device check, Privileged access, Admin door, API gateway, Private access connector, Tool router |
| IEC 62443 | Protects machines in the plant and the warehouse. | Vehicle assembly control, Plant and warehouse firewall, Warehouse system, Device check, Update service |
| Recovery, ISO 22301 | The business continues when a system, a site or a region stops. | Standby shop and payments, Database copy, Backup vault, Private circuit 1, Private circuit 2, Encrypted backup link, Site network, Provider data copy |

### Design rules

- Each packet between sites and clouds goes through the hub firewall.
- Traffic between sites and clouds never uses the public internet, except for the encrypted backup.
- No permanent administrators. Rights stop after one hour.
- Nothing calls in to a site. The integration agent calls out.
- Card numbers become tokens at the reader.
- An AI agent can suggest. A person approves.
- Each environment sends its events to one security team.

## 16. Quality checks

- [x] Each application has at least one server or data store, so it is on a site
- [x] Each interface carries a named kind of business data, with an owner and a class
- [x] Each interface that goes between zones has a route
- [x] Each cell of the control matrix is complete, or marked as planned or to confirm
- [x] Planned dates are marked as plans, not as history
- [x] No addresses, host names, serial numbers or passwords
- [x] All data is invented

## 17. Talk to me

I am based in Dubai and London.

| | |
|---|---|
| WhatsApp (London) | [+44 7956 831 696](https://wa.me/447956831696) |
| Mobile (Dubai) | [+971 52 937 6647](tel:+971529376647) |
| Email | [aamir@aamir.uk.com](mailto:aamir@aamir.uk.com) |
| Website | [www.aamir.uk.com](https://www.aamir.uk.com) |

*Aamir Khan · CIO Advisory Enterprise Architect, Data and AI Architect · AMKv1.0*
