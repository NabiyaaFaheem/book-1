# API Contract: Waitlist Form

## Overview
This document describes the interface for the waitlist form functionality that uses browser localStorage to store user information.

## Endpoints

Since this is a client-side implementation using localStorage, there are no HTTP endpoints. Instead, the following JavaScript functions are available:

### Store Waitlist Entry
- **Function**: `storeWaitlistEntry(entry)`
- **Description**: Stores a new waitlist entry in browser localStorage
- **Parameters**:
  - `entry` (object): An object containing the user's information
    - `email` (string, required): The user's email address
- **Returns**: Promise<boolean>
  - `true` if the entry was successfully stored
  - `false` if there was an error (e.g., localStorage unavailable, invalid email)
- **Validation**:
  - Email must match standard email format
  - Email must not already exist in the waitlist

### Retrieve Waitlist Entries
- **Function**: `getWaitlistEntries()`
- **Description**: Retrieves all waitlist entries from browser localStorage
- **Returns**: Promise<Array<object>>
  - Array of entry objects with email and timestamp properties
- **Note**: This is for admin purposes and may not be exposed in the final UI

## Data Format

### Waitlist Entry Object
```json
{
  "email": "user@example.com",
  "timestamp": "2026-02-14T17:00:00.000Z",
  "status": "active"
}
```

## Error Handling

- If localStorage is unavailable or full, the waitlist form will display an appropriate error message to the user
- If an email format is invalid, the form will display a validation error
- If an email already exists in the waitlist, the form will notify the user that they're already subscribed