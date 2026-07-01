# CorpFlow Security Audit

## Pre-Refactor Audit

### 1. No Tenant Isolation
- The database has no `tenants` table.
- Users from different companies are stored together.
- A query without filtering can return data from every organization.

---

### 2. Missing tenant_id
The following tables do not contain a `tenant_id` column:

- users
- projects
- billing_details

Without tenant_id, there is no way to isolate company data.

---

### 3. Cross-Tenant Relationship Risk
The `billing_details.user_id` foreign key references users globally.

A billing record could accidentally reference a user belonging to another tenant.

---

### 4. Sensitive User Information
The following fields contain sensitive information:

- password_hash
- salary

These fields should never be exposed to regular users.

---

### 5. Sensitive Billing Information
The following fields require restricted access:

- card_holder_name
- card_last4
- expiry_date
- billing_address

Only administrators should have access to billing information.

---

### 6. Missing Role-Based Access Control
The schema stores a user role but there is no documented access policy.

Required roles:

- Admin
- Manager
- User

Each role should have different permissions.

---

### 7. API Responses Are Unsafe
The current API may return entire database rows.

Sensitive fields like:

- password_hash
- salary
- billing details

should never be returned directly.

---

### 8. No Tenant Filtering
Queries currently have no tenant boundaries.

A missing WHERE clause could expose data belonging to every customer.

---

### 9. Missing Composite Indexes
Tenant-specific tables are not indexed by tenant_id.

Large SaaS applications would experience slower tenant-based queries.

---

### 10. No Security Documentation
There is no documentation explaining:

- sensitive fields
- tenant isolation
- RBAC
- indexing strategy