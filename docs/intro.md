# Welcome to Tracestory API Documentation

This is the official API documentation for Tracestory.

## Getting Started

The Tracestory API allows you to integrate with our platform to manage:

- Organizations
- Products
- Milestones
- Product Schemas
- Milestone Schemas
- [Common Use Cases](./use-cases.md)

## Authentication

The Tracestory API uses [Zitadel](https://zitadel.com) (open source) as its identity provider. All API requests require a valid JWT token obtained from the Zitadel instance at `auth.tracestory.com`.

### How to Obtain a Token

1. **Using OAuth2 Client Credentials** (for machine-to-machine integrations):

```bash
curl --request POST \
  --url https://auth.tracestory.com/oauth/v2/token \
  --header 'Content-Type: application/x-www-form-urlencoded' \
  --data grant_type=client_credentials \
  --data client_id=<your-client-id> \
  --data client_secret=<your-client-secret> \
  --data 'scope=openid profile email'
```

2. **Using OIDC Authorization Code Flow** (for user-facing applications):
   - Authorization endpoint: `https://auth.tracestory.com/oauth/v2/authorize`
   - Token endpoint: `https://auth.tracestory.com/oauth/v2/token`
   - OIDC Discovery: `https://auth.tracestory.com/.well-known/openid-configuration`

### Include Token in Requests

Add the token to the `Authorization` header with `Bearer` prefix:

```
Authorization: Bearer <your-jwt-token>
```

### X-Audience Header

All API requests also require an `X-Audience` header to identify your integration:

```
X-Audience: AUDIENCE_ID
```

The `AUDIENCE_ID` will be provided by customer support. Contact [support@tracestory.com](mailto:support@tracestory.com) to obtain your audience identifier.

### Example Request with Headers

```bash
curl -X GET "https://api.tracestory.com/organizations?page=1" \
  -H "Authorization: Bearer <your-jwt-token>" \
  -H "X-Audience: <your-audience-id>"
```
### Token Requirements

- Tokens are issued by Zitadel with claims including `accountId` and `userId`
- Tokens have an expiration time defined in the `exp` claim
- Store tokens securely and never expose them in client-side code

### Common Authentication Errors

- **401 Unauthorized**: Missing, expired, or invalid token
- **403 Forbidden**: Valid token but insufficient permissions

## Base URL

```
https://api.tracestory.com
```

## Rate Limits

API requests are rate-limited to ensure fair usage. Contact support for custom limits.

## Support

- Email: support@tracestory.com
- GitHub Issues: [https://github.com/tracestory/tracestory-api-docs](https://github.com/tracestory/tracestory-api-docs)
