# Welcome to Tracestory API Documentation

This is the official API documentation for Tracestory.

## Getting Started

The Tracestory API allows you to integrate with our platform to manage:

- Organizations
- Products
- Milestones
- Product Schemas
- Milestone Schemas
- Insights
- [Common Use Cases](./use-cases.md)

## Authentication

All API requests require a valid JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

### Token Requirements

- Tokens are issued with specific claims including `accountId` and `userId`
- Tokens have an expiration time defined in the `exp` claim
- Store tokens securely and never expose them in client-side code

### Common Authentication Errors

- **401 Unauthorized**: Missing or invalid token
- **403 Forbidden**: Valid token but insufficient permissions

## Base URL

```
https://api-sandbox.tracestory.com
```

## Rate Limits

API requests are rate-limited to ensure fair usage. Contact support for custom limits.

## Support

- Email: support@tracestory.com
- GitHub Issues: [https://github.com/tracestory/tracestory-api-docs](https://github.com/tracestory/tracestory-api-docs)
