# Use Cases

This page describes the traceability use cases for the Tracestory API, focusing on real-world supply chain scenarios. Each use case maps to Critical Tracking Events (CTEs) and Key Data Elements (KDEs) that can be recorded via the API.

---

## 1. Farm to Fork: Soybean Oil Traceability

**Persona:** Supply Chain Manager

**Goal:** Achieve end-to-end traceability for soybean oil, from farm cultivation through to retail distribution, enabling full batch traceability and regulatory compliance.

This use case covers the complete "Farm to Fork" journey for soybean oil production, ensuring every drop can be traced back to the specific plot of land where the beans were harvested.

### 1.1 Primary Production (The Farm)

This stage focuses on the cultivation and harvesting of soybeans. Traceability here is vital for verifying sustainability claims (e.g., non-GMO or deforestation-free).

**Critical Tracking Events (CTEs):**

- Land preparation
- Seeding
- Application of inputs (fertilizers, pesticides)
- Harvesting

**Key Data Elements (KDEs) to Record:**

| Field | Description |
| --- | --- |
| `farmId` | Unique identifier for the farm/location (GPS coordinates or polygon of the plot) |
| `batchNumber` | Lot number assigned at harvest |
| `commodityType` | Variety of soybean (e.g., High Oleic, GMO, Non-GMO) |
| `harvestDate` | Timestamp of harvest completion |
| `inputApplication` | Records of fertilizers/pesticides used |

**API Usage:**

- Create a **Product** for the harvested batch: `POST /products`
- Record the harvest milestone: `POST /milestones` with event type `HARVEST`
- Attach GPS/polygon data to the product's custom attributes

**Example Request:**

```json
{
  "name": "Soybean Batch #SB-2024-001",
  "description": "Non-GMO High Oleic Soybeans - Harvest 2024",
  "customAttributes": {
    "farmId": "FARM-001",
    "farmGps": "-19.4655,-42.2479",
    "commodityType": "Non-GMO High Oleic",
    "harvestDate": "2024-03-15T14:30:00Z",
    "areaHectares": 150,
    "sustainabilityCertification": "RTRS"
  }
}
```

---

### 1.2 Origination & Storage (The Elevator)

After harvest, beans are transported to a local collection point or silo. This is a critical point for "mass balance" or "identity preserved" tracking.

**Critical Tracking Events (CTEs):**

- Receiving
- Drying
- Cleaning
- Storage

**Key Data Elements (KDEs) to Record:**

| Field | Description |
| --- | --- |
| `inboundTransactionId` | Link to Farm ID and Transport ID |
| `weight` | Verified weight via scale tickets |
| `volume` | Volume measurement |
| `qualityMetrics` | Moisture content, foreign material %, protein levels |
| `siloId` | Identifier of the silo where the batch is stored |

**API Usage:**

- Create a **Milestone** for receipt: `POST /milestones` with event type `RECEIVED_AT_ELEVATOR`
- Link to the inbound transaction: `POST /milestones` with event type `TRANSFORM`
- Update product custom attributes with quality metrics

**Example Request:**

```json
{
  "productId": "prod_abc123",
  "organizationId": "org_xyz789",
  "name": "Received at Elevator",
  "eventType": "RECEIVED_AT_ELEVATOR",
  "occurredAt": "2024-03-16T09:00:00Z",
  "customAttributes": {
    "inboundTransactionId": "TXN-IN-2024-001",
    "farmId": "FARM-001",
    "transportId": "TRUCK-001",
    "weight": 45000,
    "weightUnit": "kg",
    "moistureContent": 12.5,
    "foreignMaterial": 1.2,
    "proteinLevel": 38.5,
    "siloId": "SILO-A12"
  }
}
```

---

### 1.3 Processing & Extraction (The Crushing Plant)

This is the transformation stage where soybeans are processed into crude oil and soybean meal.

**Critical Tracking Events (CTEs):**

- Crushing
- Solvent extraction (or expeller pressing)
- Degumming

**Key Data Elements (KDEs) to Record:**

| Field | Description |
| --- | --- |
| `transformationId` | Link between input (raw beans) and output (crude oil) |
| `processingDate` | Date and shift of processing |
| `processingShift` | Production shift (day/night) |
| `yieldRatio` | Amount of oil produced per ton of beans |
| `storageTankId` | Identifier for the resulting crude oil storage |
| `inputBatchId` | Reference to the input soybean batch |
| `outputBatchId` | Reference to the output oil batch |

**API Usage:**

- Create a **Transformation** linking input and output: `POST /milestones` with event type `TRANSFORM`
- Record processing details in custom attributes
- Create new Product entries for outputs (crude oil, soybean meal)

**Example Request:**

```json
{
  "productId": "prod_abc123",
  "organizationId": "org_xyz789",
  "name": "Crushing & Extraction",
  "eventType": "TRANSFORM",
  "occurredAt": "2024-03-20T06:00:00Z",
  "customAttributes": {
    "transformationId": "XFMR-2024-003",
    "processingDate": "2024-03-20",
    "processingShift": "DAY",
    "inputBatchId": "prod_abc123",
    "inputWeight": 50000,
    "outputCrudeOilWeight": 9800,
    "outputMealWeight": 38500,
    "yieldRatio": 0.196,
    "extractionMethod": "SOLVENT",
    "storageTankId": "TANK-C01",
    "temperature": 45,
    "solventUsed": "HEXANE"
  },
  "outputs": [
    {
      "name": "Crude Soybean Oil - Batch CO-2024-003",
      "customAttributes": {
        "oilType": "CRUDE_SOYBEAN",
        "acidValue": 2.5,
        "phosphorusContent": 180
      }
    },
    {
      "name": "Soybean Meal - Batch SM-2024-003",
      "customAttributes": {
        "mealType": "SOLVENT",
        "proteinContent": 46.5,
        "moistureContent": 11.0
      }
    }
  ]
}
```

---

### 1.4 Refining & Packaging (The Refinery)

Crude oil is refined to make it edible (RBD: Refined, Bleached, and Deodorized) and then bottled.

**Critical Tracking Events (CTEs):**

- Neutralization
- Bleaching
- Deodorizing
- Bottling

**Key Data Elements (KDEs) to Record:**

| Field | Description |
| --- | --- |
| `refiningBatchId` | Tracks chemical/physical changes during refining |
| `packagingBatchId` | Lot number printed on the final bottle |
| `expiryDate` | Best before date determined by processing data |
| `gtin` | Global Trade Item Number for the retail unit |
| `productionLine` | Which production line was used |
| `rbdStage` | Current RBD stage (Refined, Bleached, Deodorized) |

**API Usage:**

- Record refining milestones: `POST /milestones` with event types `REFINED`, `BLEACHED`, `DEODORIZED`
- Create final product with packaging details: `POST /products`
- Record bottling event: `POST /milestones` with event type `PACKAGED`

**Example Request:**

```json
{
  "productId": "prod_crude001",
  "organizationId": "org_xyz789",
  "name": "Bottling Complete",
  "eventType": "PACKAGED",
  "occurredAt": "2024-03-25T16:00:00Z",
  "customAttributes": {
    "refiningBatchId": "REF-2024-005",
    "packagingBatchId": "LOT-2024-005-A",
    "gtin": "12345678901234",
    "expiryDate": "2026-03-25",
    "productionLine": "LINE-02",
    "bottleSize": "1L",
    "bottleMaterial": "PET",
    "cartonQuantity": 12,
    "palletId": "PALLET-001",
    "rbdStage": "COMPLETED"
  }
}
```

---

### 1.5 Distribution & Retail (The Fork)

The final stage ensures the product moves through the cold chain or ambient logistics to the consumer.

**Critical Tracking Events (CTEs):**

- Dispatch to Distribution Center (DC)
- Transport
- Arrival at retail shelves
- Point of Sale

**Key Data Elements (KDEs) to Record:**

| Field | Description |
| --- | --- |
| `sscc` | Serial Shipping Container Code |
| `transactionId` | Link between processor and retailer |
| `posTimestamp` | When the consumer purchases the specific lot |
| `destinationType` | Distribution Center, Wholesaler, Retailer |
| `destinationId` | Identifier of the receiving facility |
| `temperatureLog` | Cold chain temperature record |

**API Usage:**

- Record dispatch: `POST /milestones` with event type `DISPATCHED`
- Record arrival: `POST /milestones` with event type `ARRIVED`
- Track retail sale via POS integration

**Example Request:**

```json
{
  "productId": "prod_bottled001",
  "organizationId": "org_xyz789",
  "name": "Dispatched to Retailer",
  "eventType": "DISPATCHED",
  "occurredAt": "2024-03-26T08:00:00Z",
  "customAttributes": {
    "sscc": "003012345678901234",
    "transactionId": "TXN-OUT-2024-050",
    "destinationType": "DISTRIBUTION_CENTER",
    "destinationId": "DC-SAO-PAULO-001",
    "transportMode": "ROAD",
    "vehicleId": "TRUCK-042",
    "temperatureMin": 18,
    "temperatureMax": 22,
    "estimatedArrival": "2024-03-26T14:00:00Z"
  }
}
```

---

### Traceability Flow Summary

| Stage | Main CTE (Event) | Primary KDE (Data) |
| --- | --- | --- |
| **Farm** | Harvest | Plot GPS / Harvest Date |
| **Elevator** | Receipt | Scale Ticket / Silo ID |
| **Crush** | Extraction | Transformation Link (Input/Output) |
| **Refinery** | Bottling | Final Lot Number / GTIN |
| **Retail** | Sale | SSCC / POS Timestamp |

---

## 2. Batch Digitalization (Operations Manager)

**Persona:** Miguel, Ops Manager

**Goal:** Migrate a large volume of data from legacy spreadsheets to the Tracestory platform for live traceability.

### Steps:

1.  **Upload CSV:**
    Use the `POST /ui/import/upload` endpoint to stream your CSV file (up to 100MB) directly to our S3-backed processing engine.

2.  **Map Fields:**
    Once uploaded, use `POST /ui/import/map` to configure how your CSV headers correspond to Tracestory **Product** and **Milestone** fields. You can also utilize AI mapping suggestions.

3.  **Validate Data:**
    Access the interactive validation grid via `GET /ui/import/validate`. Here you can fix formatting errors or missing fields inline. The system re-validates data in real-time.

4.  **Commit to Production:**
    After resolving all errors, trigger the atomic insertion to production using `POST /ui/import/commit`. For datasets larger than 1,000 rows, this process runs in the background.

---

## 3. Floor Verification (Field Worker)

**Persona:** Elena, QC Inspector

**Goal:** Verify product milestones on the factory floor and record real-time operational events.

### Steps:

1.  **Scan QR Code:**
    Scan a product's QR code to be directed to a high-speed SSR detail page.

2.  **Verify History:**
    Review the full milestone history and product details (e.g., origin, batch ID, previous processing steps).

3.  **Append live Milestone:**
    Record a new event (e.g., "Initial Wash", "Quality Check Passed") using the mobile interface. This update is instantly reflected across the platform.

---

## 4. System Hygiene (Admin)

**Persona:** Nicolas, System Admin

**Goal:** Maintain system performance by managing staging data and cleaning up abandoned import attempts.

### Steps:

1.  **Monitor Staging Area:**
    Access staging metrics to view uncommitted drafts and storage usage across organizations.

2.  **Purge Stale Drafts:**
    The system automatically purges staging records older than 4 hours via TTL (Time-To-Live), but admins can manually trigger a purge using the administration endpoints or the system console.

3.  **Maintain Organization Isolation:**
    Ensure 100% logical separation of organization data by validating that all staged records are tagged with the correct `organizationId`.
