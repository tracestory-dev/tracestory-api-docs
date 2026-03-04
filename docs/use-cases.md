# Use Cases

This page describes the traceability use cases for the Tracestory API, focusing on real-world supply chain scenarios. Each use case demonstrates the typical API interaction workflow and maps to Critical Tracking Events (CTEs) and Key Data Elements (KDEs) that can be recorded via the API.

---

## 1. Cotton Seed Container Traceability

**Persona:** Supply Chain Manager

**Goal:** Achieve end-to-end traceability for cotton seed containers, from dispatch through transportation and delivery, enabling full container traceability, quality inspections, and regulatory compliance.

This use case covers the typical API interaction workflow for recording container movements, inspections, and product transformations using the Tracestory API.

### Typical API Workflow

The standard sequence of API interactions is:

1. **Create an Organization** — Set up the organizational context
2. **List Product Schemas** — Discover available product types and their data structures
3. **Create Products** — Register traceable items (e.g., containers)
4. **List Milestone Schemas** — Discover available event types for a product schema
5. **Create Milestones** — Record events against products (e.g., inspections, transport)
6. **Create Transformation Milestones** — Link products together when one is derived from or related to another

---

### Step 1: Create an Organization

Before creating any products or milestones, you need an organization to scope all data. Use `POST /organizations` to create one.

**Endpoint:** `POST /organizations`

**Permissions:** `organizations:write`

**Example Request:**

```json
{
  "name": "CITEC Inspecciones",
  "media": {
    "network": "https://citec.com.ar",
    "whatsapp": "+5493515551234",
    "other": "https://citec.com.ar/contacto"
  },
  "data": {
    "description": "Empresa de inspección y verificación de cargas para exportación de granos y oleaginosas.",
    "image": "https://tracestory-prod.s3.sa-east-1.amazonaws.com/5e2a2947-f59a-49a7-9396-c137be0ae8df/descarga.png",
    "alert": true
  },
  "logoUrl": "https://tracestory-prod.s3.sa-east-1.amazonaws.com/5e2a2947-f59a-49a7-9396-c137be0ae8df/descarga.png",
  "country": "argentina",
  "state": "cordoba",
  "city": "rio cuarto",
  "address": "Av. San Martin 123",
  "coordinates": "-31.501897187263943, -64.29011238332932"
}
```

**Example Response (201):**

```json
{
  "_id": "662d6b7c3f08f600e6da5a24",
  "name": "CITEC Inspecciones",
  "logoUrl": "https://tracestory-prod.s3.sa-east-1.amazonaws.com/5e2a2947-f59a-49a7-9396-c137be0ae8df/descarga.png"
}
```

> **Save the `_id`** — You will use this `organization` ID in all subsequent requests.

---

### Step 2: List Product Schemas

Product schemas define the structure and fields available for a specific type of product. Use `GET /productSchemas` to discover which product types are available for your account.

**Endpoint:** `GET /productSchemas`

**Permissions:** `productSchemas:read`

**Query Parameters:**

| Parameter | Type | Description |
| --- | --- | --- |
| `page` | integer | Page number for pagination |
| `productId` | string | Filter by product ID |

**Example Request:**

```
GET /productSchemas?page=1
```

**Example Response (200):**

```json
{
  "collection": [
    {
      "_id": "662d616672d27674d3eae658",
      "vertical": "662d5a7c72d27674d3eae5d9",
      "version": "1.0.0",
      "name": "Cotton Seed",
      "schema": {
        "type": "object",
        "title": "",
        "properties": {
          "identifier": {
            "type": "string",
            "title": "Contenedor N°",
            "description": "Unique alphanumeric identifier for a container."
          },
          "imageUrl": {
            "type": "string",
            "title": "Image",
            "description": "URL pointing to an image related to the container's contents or condition."
          },
          "videoUrl": {
            "type": "string",
            "title": "Video",
            "description": "URL linking to a video file providing visual information about the container."
          },
          "subTitle": {
            "type": "string",
            "title": "Producto",
            "description": "Short descriptive title or name of the product within the container."
          },
          "nOrden": {
            "type": "string",
            "title": "N°de Orden Citec:",
            "description": "Citec order number referencing the container's processing or shipment."
          },
          "location": {
            "type": "string",
            "title": "Ubicación:",
            "description": "Current geographic location or coordinates of the container."
          },
          "inspector": {
            "type": "string",
            "title": "Inspector:",
            "description": "Name or identifier of the inspector who examined the container."
          },
          "revisor": {
            "type": "string",
            "title": "Revisor:",
            "description": "Name or identifier of the person who reviewed the inspection report."
          },
          "description": {
            "type": "string",
            "title": "Descripción:",
            "description": "Free-text description providing additional details about the container's contents or status."
          },
          "nameFile1": {
            "type": "string",
            "title": "Documento:",
            "description": "Name of a document associated with the container."
          },
          "file1": {
            "type": "string",
            "title": "Archivo",
            "description": "The actual file content associated with the container."
          },
          "client": {
            "type": "string",
            "title": "Cliente:",
            "description": "Name or identifier of the client associated with the container."
          },
          "loadingPlace": {
            "type": "string",
            "title": "Lugar de Carga:",
            "description": "Specifies the location where the container was loaded."
          }
        }
      },
      "currentVersion": "6720116681f40eac3163f1da",
      "account": "662bf41b72d27674d3eae577"
    }
  ],
  "totalDocs": 1
}
```

> **Save the `_id`** and **`currentVersion`** — You will use these as `productSchema` and `productSchemaVersion` when creating products.

---

### Step 3: Create Products

With the organization and product schema identified, you can now create traceable products. The `dataSchema` fields must conform to the product schema's structure discovered in Step 2.

**Endpoint:** `POST /products`

**Permissions:** `products:write`

**Required Fields:**

| Field | Type | Description |
| --- | --- | --- |
| `dataSchema` | object | Dynamic product data. Must include an `identifier` field. |
| `organization` | string | ID of the organization (from Step 1) |
| `productSchema` | string | ID of the product schema (from Step 2) |
| `showLogo` | boolean | Whether to display the organization logo |

**Example Request:**

```json
{
  "dataSchema": {
    "identifier": "TCNU 745209-7",
    "imageUrl": "https://tracestory-prod.s3.sa-east-1.amazonaws.com/bd72838d-059f-4bac-b655-88b000c7807c/WhatsApp%20Image%202024-04-29%20at%209.47.37%20AM.jpeg"
  },
  "productSchema": "662d616672d27674d3eae658",
  "account": "662bf41b72d27674d3eae577",
  "organization": "662d6b7c3f08f600e6da5a24",
  "productSchemaVersion": "6720116681f40eac3163f1da",
  "showLogo": true
}
```

**Example Response (201):**

```json
{
  "_id": "663fbf8aa460c8a491eabbb1",
  "uuid": "0197474a-c23e-742a-8f2e-bcfeda34738d",
  "dataSchema": {
    "identifier": "TCNU 745209-7",
    "imageUrl": "https://tracestory-prod.s3.sa-east-1.amazonaws.com/bd72838d-059f-4bac-b655-88b000c7807c/WhatsApp%20Image%202024-04-29%20at%209.47.37%20AM.jpeg"
  },
  "productSchema": "662d616672d27674d3eae658",
  "productSchemaVersion": "6720116681f40eac3163f1da",
  "account": "662bf41b72d27674d3eae577",
  "organization": {
    "_id": "662d6b7c3f08f600e6da5a24",
    "name": "CITEC Inspecciones"
  },
  "countOfInsights": 0,
  "countOfMilestones": 0,
  "transformations": [],
  "hasDestination": false,
  "hasOrigin": false,
  "isUnidentified": false,
  "requirementsSatisfied": false,
  "createdAt": "2024-05-11T18:50:00.000Z",
  "updatedAt": "2024-05-11T18:50:00.000Z"
}
```

> **Save the `_id`** — You will use this `product` ID when creating milestones.

---

### Step 4: List Milestone Schemas

Milestone schemas define the types of events that can be recorded against a product. Use `GET /milestoneSchemas` to discover available event types. You can filter by `productId` to see only the milestone schemas relevant to a specific product schema.

**Endpoint:** `GET /milestoneSchemas`

**Permissions:** `milestoneSchemas:read`

**Query Parameters:**

| Parameter | Type | Description |
| --- | --- | --- |
| `page` | integer | Page number for pagination |
| `productId` | string | Filter milestone schemas by product ID |

**Example Request:**

```
GET /milestoneSchemas?page=1&productId=663fbf8aa460c8a491eabbb1
```

**Example Response (200):**

The response includes both regular milestone schemas (for recording events like inspections) and transformation milestone schemas (for linking products together).

```json
{
  "collection": [
    {
      "_id": "662d648f72d27674d3eae688",
      "vertical": "662d5a7c72d27674d3eae5d9",
      "version": "1.0.0",
      "name": "Reporte de Transporte",
      "schema": {
        "type": "object",
        "title": "",
        "properties": {
          "truckLicensePlate": {
            "type": "string",
            "title": "Patentes Camión:",
            "description": "Truck license plate number(s) associated with the record."
          },
          "trailerLicensePlate": {
            "type": "string",
            "title": "Patentes Trailer:",
            "description": "Trailer license plate number(s) associated with the record."
          },
          "grossWeightTn": {
            "type": "string",
            "title": "Peso Bruto (Tn):",
            "description": "Gross weight in metric tons."
          },
          "tareWeightTn": {
            "type": "string",
            "title": "Tara (Tn):",
            "description": "Tare weight in metric tons."
          },
          "netWeightTn": {
            "type": "string",
            "title": "Peso Neto (Tn):",
            "description": "Net weight in metric tons."
          },
          "citecSeal": {
            "type": "string",
            "title": "Precinto CITEC:",
            "description": "CITEC seal number used to secure cargo."
          },
          "maritimeSeal": {
            "type": "string",
            "title": "Precinto Marítimo:",
            "description": "Maritime seal number."
          },
          "humidity": {
            "type": "string",
            "title": "Humedad:",
            "description": "Humidity reading for the cargo."
          }
        }
      },
      "currentVersion": "67201fae81f40eac31643acc"
    },
    {
      "_id": "662d7b54281736efe9c537ef",
      "vertical": "662d5a7c72d27674d3eae5d9",
      "version": "1.0.0",
      "name": "Reporte Fotográfico",
      "schema": {
        "type": "object",
        "title": "",
        "properties": {
          "truckLicensePlates": {
            "type": "string",
            "title": "Pantentes Camión:"
          },
          "trailerLicensePlates": {
            "type": "string",
            "title": "Patentes Trailer:"
          },
          "interiorExteriorImages": {
            "type": "string",
            "title": "Imágenes Int. y Ext.:"
          },
          "loadingProcess": {
            "type": "string",
            "title": "Proceso de Carga:"
          },
          "lightTest": {
            "type": "string",
            "title": "Test de Luz:"
          },
          "citecSeal": {
            "type": "string",
            "title": "Precinto CITEC:"
          },
          "shippingCompanySeal": {
            "type": "string",
            "title": "Precinto Naviera:"
          },
          "consolidatedContainer": {
            "type": "string",
            "title": "Container Consolidado:"
          },
          "document": {
            "type": "string",
            "title": "Documento:"
          }
        }
      },
      "currentVersion": "67201fae81f40eac31643bcc"
    }
  ],
  "totalDocs": 2
}
```

> **Save the milestone schema `_id`** and **`currentVersion`** — You will use these as `milestoneSchema` and `milestoneSchemaVersion` when creating milestones.

---

### Step 5: Create Milestones

Record events against a product by creating milestones. The `dataSchema` must conform to the milestone schema's structure discovered in Step 4.

**Endpoint:** `POST /milestones`

**Permissions:** `milestones:write`

**Required Fields:**

| Field | Type | Description |
| --- | --- | --- |
| `dataSchema` | object | Event data matching the milestone schema structure |
| `milestoneSchema` | string | ID of the milestone schema (from Step 4) |
| `product` | string | ID of the product this milestone belongs to (from Step 3) |
| `organization` | string | ID of the organization (from Step 1) |

**Optional Fields:**

| Field | Type | Description |
| --- | --- | --- |
| `milestoneSchemaVersion` | string | Specific version of the milestone schema |
| `occurred_at` | string | ISO 8601 timestamp of when the event occurred |
| `name` | string | Optional name (auto-filled from schema if omitted) |
| `i18n` | object | Internationalization data |

**Example Request — Transport Report:**

```json
{
  "dataSchema": {
    "occurred_at": "2024-05-11T19:01:48.289Z",
    "uploadDate": "2024-04-29T00:00:00.000Z",
    "truckLicensePlate": "BEY 017",
    "trailerLicensePlate": "BGH 185",
    "grossWeightTn": "43000",
    "tareWeightTn": "17980",
    "netWeightTn": "25020",
    "citecSeal": "0003876",
    "maritimeSeal": "ML-PY 0098791",
    "humidity": "10"
  },
  "milestoneSchema": "662d648f72d27674d3eae688",
  "product": "663fbf8aa460c8a491eabbb1",
  "organization": "662d6b7c3f08f600e6da5a24",
  "occurred_at": "2024-05-11T19:01:45.875Z",
  "milestoneSchemaVersion": "67201fae81f40eac31643acc"
}
```

**Example Response (200):**

```json
{
  "uuid": "0197474a-5039-755a-a9fc-957bcab2b2fe",
  "_id": "664008f4a460c8a491eabc12",
  "name": "Reporte de Transporte",
  "dataSchema": {
    "occurred_at": "2024-05-11T19:01:48.289Z",
    "uploadDate": "2024-04-29T00:00:00.000Z",
    "truckLicensePlate": "BEY 017",
    "trailerLicensePlate": "BGH 185",
    "grossWeightTn": "43000",
    "tareWeightTn": "17980",
    "netWeightTn": "25020",
    "citecSeal": "0003876",
    "maritimeSeal": "ML-PY 0098791",
    "humidity": "10"
  },
  "milestoneSchema": "662d648f72d27674d3eae688",
  "milestoneSchemaVersion": "67201fae81f40eac31643acc",
  "product": "663fbf8aa460c8a491eabbb1",
  "organization": "662d6b7c3f08f600e6da5a24",
  "account": "662bf41b72d27674d3eae577",
  "readOnly": false,
  "createdAt": "2024-05-11T19:02:00.000Z"
}
```

---

### Step 6: Create a Transformation Milestone

When a new product is created and it is derived from or related to an existing product (a **transformation**), you link them together by creating a transformation milestone. This uses a special milestone schema whose `dataSchema` contains `nodeId` (the ID of the related product) and `nodeType` (always `"Product"`).

This is essential for modeling supply chain transformations — e.g., raw materials becoming processed goods, or multiple containers being consolidated into a shipment.

**Endpoint:** `POST /milestones`

**Permissions:** `milestones:write`

#### Prerequisite: Create the Second Product

First, create the new product that will be linked (e.g., a second container in the same shipment):

```json
{
  "dataSchema": {
    "identifier": "MSCU 882104-3"
  },
  "productSchema": "662d616672d27674d3eae658",
  "account": "662bf41b72d27674d3eae577",
  "organization": "662d6b7c3f08f600e6da5a24",
  "productSchemaVersion": "6720116681f40eac3163f1da",
  "showLogo": true
}
```

Assume the new product is created with `_id`: `"6654ca578ad7df8f26a5fc6f"`.

#### Create the Transformation Milestone

Now link the two products together by creating a transformation milestone on the **original** product, referencing the newly created product:

**Example Request:**

```json
{
  "dataSchema": {
    "nodeId": "6654ca578ad7df8f26a5fc6f",
    "nodeType": "Product",
    "occurred_at": "2024-05-27T18:00:56.055Z"
  },
  "milestoneSchema": "662d7b54281736efe9c537ef",
  "product": "663fbf8aa460c8a491eabbb1",
  "organization": "662d6b7c3f08f600e6da5a24",
  "occurred_at": "2024-05-27T18:00:56.055Z",
  "milestoneSchemaVersion": "67201fae81f40eac31643bcc"
}
```

**Key Fields for Transformation Milestones:**

| Field | Description |
| --- | --- |
| `dataSchema.nodeId` | The `_id` of the related product being linked |
| `dataSchema.nodeType` | Must be `"Product"` — indicates the linked node is a product |
| `dataSchema.occurred_at` | When the transformation event occurred |

**Example Response (200):**

```json
{
  "uuid": "0197474a-6140-755a-b0fc-a68dca32c3gf",
  "_id": "6654d1238ad7df8f26a5fd70",
  "name": "Reporte Fotográfico",
  "dataSchema": {
    "nodeId": "6654ca578ad7df8f26a5fc6f",
    "nodeType": "Product",
    "occurred_at": "2024-05-27T18:00:56.055Z"
  },
  "milestoneSchema": "662d7b54281736efe9c537ef",
  "milestoneSchemaVersion": "67201fae81f40eac31643bcc",
  "product": "663fbf8aa460c8a491eabbb1",
  "organization": "662d6b7c3f08f600e6da5a24",
  "account": "662bf41b72d27674d3eae577",
  "transformation": {
    "nodeId": "6654ca578ad7df8f26a5fc6f",
    "nodeType": "Product"
  },
  "readOnly": false,
  "createdAt": "2024-05-27T18:01:00.000Z"
}
```

---

### Complete Workflow Summary

| Step | Endpoint | Method | Purpose |
| --- | --- | --- | --- |
| 1 | `/organizations` | `POST` | Create the organizational context |
| 2 | `/productSchemas` | `GET` | Discover available product types and their data fields |
| 3 | `/products` | `POST` | Register a traceable product (container) |
| 4 | `/milestoneSchemas` | `GET` | Discover available event types for the product |
| 5 | `/milestones` | `POST` | Record an event (transport report, inspection, etc.) |
| 6 | `/products` + `/milestones` | `POST` | Create a related product and link via transformation milestone |

---

## 2. Floor Verification (Field Worker)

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

## 3. System Hygiene (Admin)

**Persona:** Nicolas, System Admin

**Goal:** Maintain system performance by managing staging data and cleaning up abandoned import attempts.

### Steps:

1.  **Monitor Staging Area:**
    Access staging metrics to view uncommitted drafts and storage usage across organizations.

2.  **Purge Stale Drafts:**
    The system automatically purges staging records older than 4 hours via TTL (Time-To-Live), but admins can manually trigger a purge using the administration endpoints or the system console.

3.  **Maintain Organization Isolation:**
    Ensure 100% logical separation of organization data by validating that all staged records are tagged with the correct `organizationId`.
