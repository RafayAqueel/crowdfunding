# Crowd Funding Project

## Run steps

1. Create PostgreSQL database:

```sql
CREATE DATABASE crowdfunding_db;
```

2. Update DB password in:

```text
src/main/resources/application.properties
```

3. In IntelliJ, right-click `pom.xml` and choose Maven > Reload Project.

4. Run:

```text
src/main/java/org/example/CrowdfundingApplication.java
```

## Test APIs

### Register user
POST http://localhost:8080/api/users/register

```json
{
  "firstName": "Tousif",
  "lastName": "Mulla",
  "email": "tousif@example.com",
  "password": "123456",
  "role": "USER"
}
```

### Login
POST http://localhost:8080/api/users/login

```json
{
  "email": "tousif@example.com",
  "password": "123456"
}
```

### Create campaign
POST http://localhost:8080/api/campaigns

```json
{
  "title": "Support Education",
  "description": "Help students with books and digital learning kits",
  "targetAmount": 50000,
  "endDate": "2026-12-31",
  "userId": 1
}
```

### Approve campaign
PATCH http://localhost:8080/api/campaigns/1/status?status=APPROVED

### Donate
POST http://localhost:8080/api/donations

```json
{
  "donorId": 1,
  "campaignId": 1,
  "amount": 1000
}
```
