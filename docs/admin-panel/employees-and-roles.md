---
sidebar_position: 3
title: "Employees & Roles"
description: "Manage employee profiles, PINs, roles, permissions, and time tracking in the admin panel"
---

# Employees & Roles

The employees section of the admin panel is where you create staff profiles, manage POS access PINs, define roles with granular permissions, and track employee hours.

## Employee Management

### Creating an Employee

### Open Employees

Navigate to **Admin → Employees** in the sidebar.

### Click Create Employee

Tap the **Add Employee** button to open the employee form.

### Fill in basic information

Enter the employee's details (see fields below).

### Assign roles

Select one or more roles for the employee. Roles determine what the employee can do on the POS.

### Save

Save the employee profile. A PIN is generated automatically.

### Employee Fields

| Field | Description | Required |
|-------|-------------|----------|
| **First name** | Employee's first name | Yes |
| **Last name** | Employee's last name | Yes |
| **Display name** | Name shown on the POS, receipts, and kitchen tickets | Yes |
| **Phone** | Contact phone number | No |
| **Gender** | Male, Female, Other, or Prefer Not to Say | No |
| **Job type** | Full-Time, Part-Time, Contractor, or Intern | No |
| **Birth date** | Date of birth | No |
| **Start date** | Employment start date | No |
| **Address** | Home address (street, city, state, zip) | No |

### Employee Status

- **Active** — Employee can log into the POS and appears in scheduling
- **Archived** — Employee cannot log in but their historical data (orders, tips, time records) is preserved

Toggle between active and archived status from the employee list.

## PIN Management

Every employee needs a **4-digit PIN** to log into the POS.

| Action | Description |
|--------|-------------|
| **Generate** | Automatically generates a unique PIN when creating a new employee |
| **View** | View an employee's current PIN from their profile |
| **Reset** | Generate a new PIN for an employee (the old PIN stops working immediately) |

:::tip
PINs are unique across your restaurant — no two employees can have the same PIN. If you need to reassign a PIN, reset the original employee's PIN first.
:::

## Link Existing Employee

For multi-location restaurants within the same tenant, you can **link an existing employee** from another location instead of creating a duplicate profile:

1. Click **Link Existing Employee**
2. Search for the employee by name across your other restaurants
3. Select the employee and assign roles specific to this location
4. The employee can now log into both locations with the same PIN

## Role Management

Roles define what employees can do on the POS. Each role has a name, description, and a set of permissions.

### Creating a Role

### Navigate to Roles

Go to **Admin → Employees → Roles**.

### Create a new role

Click **Add Role** and enter a name (e.g., "Server", "Bartender", "Manager") and optional description.

### Configure permissions

Select which permissions this role should have from the permission matrix.

### Save

Save the role. It's now available when assigning roles to employees.

| Field | Description |
|-------|-------------|
| **Role name** | Display name for the role (e.g., "Server", "Manager") |
| **Description** | Optional description of the role's responsibilities |
| **Status** | Active or Inactive — inactive roles cannot be assigned to employees |

## Permission Matrix

The permission matrix provides granular control over what each role can do. Permissions are organized hierarchically by category.

### Permission Categories

Permissions are grouped into functional areas:

| Category | Examples |
|----------|---------|
| **Orders** | Create orders, modify orders, transfer tables, reopen checks |
| **Payments** | Process payments, void transactions, issue refunds, adjust tips |
| **Menu** | 86 items, view pricing, access modifiers |
| **Management** | View reports, manage cash drawer, close day, settle batch |
| **Settings** | Access POS settings, refresh terminal, view employee info |

### Managing Permissions

- **Search** — Use the search bar to quickly find specific permissions
- **Select all / Deselect all** — Quickly toggle all permissions within a category
- **Per-category controls** — Expand each category to see and toggle individual permissions
- **Hierarchical inheritance** — Some parent permissions automatically grant their child permissions

:::note
There are 50+ individual permissions available. A "Manager" role typically has most permissions enabled, while a "Server" role has a focused subset for order-taking and payment processing.
:::

## Time Tracking

The time tracking section lets you view and manage employee timesheets.

### Viewing Timesheets

Navigate to **Admin → Employees → Time Tracking** to see a summary of all employee clock-in/clock-out records.

### Creating a Timesheet Entry

Manually add or correct a timesheet entry:

| Field | Description |
|-------|-------------|
| **Employee** | Select the employee |
| **Role** | The role the employee worked under |
| **Business date** | The date of the shift |
| **Clock in** | Clock-in time |
| **Clock out** | Clock-out time |
| **Declared cash tip** | Cash tips declared by the employee for the shift |

:::tip
Time tracking data integrates with the Time Card Report in the reports section for payroll processing and labor cost analysis.
:::

## Next Steps

- **[Restaurant Settings](/admin-panel/restaurant-settings)** — Configure operational hours, terminals, and other restaurant-level settings.
- **[Reports](/admin-panel/reports)** — View time card reports and other employee analytics.
