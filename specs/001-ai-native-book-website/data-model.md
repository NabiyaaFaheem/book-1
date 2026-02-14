# Data Model: AI-Native Book Website

## Entities

### Book Content
- **Fields**:
  - id: string (unique identifier for the chapter)
  - title: string (title of the chapter)
  - content: string (MDX-formatted content of the chapter)
  - topics: array of strings (list of topics covered in the chapter)
  - order: number (position in the book sequence)
  - createdAt: Date (when the chapter was created)
  - updatedAt: Date (when the chapter was last updated)

- **Relationships**: None (standalone entity)

- **Validation Rules**:
  - title must be between 5 and 100 characters
  - content must be valid MDX format
  - topics array must contain exactly 2 topics
  - order must be between 1 and 5 (for 5 chapters)

### Waitlist Entry
- **Fields**:
  - email: string (user's email address)
  - timestamp: Date (when the entry was created)
  - status: string (active, unsubscribed)

- **Relationships**: None (standalone entity)

- **Validation Rules**:
  - email must be a valid email format
  - email must be unique among localStorage entries

## State Transitions

### Waitlist Entry
- **Active** (default): Entry is active and user is on the waitlist
- **Unsubscribed**: User has opted out of communications

## Data Flow

1. Book content is loaded from MDX files in `/content/chapters/`
2. Book content is processed and rendered on the Book page
3. User interacts with the waitlist form on the Contact page
4. Waitlist entry is validated and stored in browser localStorage