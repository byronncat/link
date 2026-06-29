# Project Proposal: Centralized Knowledge Base System

## Objective

Develop a centralized, web-based system for storing, organizing knowledge. The application will empower users to manage nested pages, write in Markdown, and manage version history.

## Scope

### In Scope

#### Must Have

- **Workspace Navigation (Sidebar)**: Hierarchical page structure with parent-child relationships and interactive nesting.
- **Page Editor**: Markdown editing support, rendering preview, and block-like custom editing options.
- **Full-Text Search**: Global search filter across all pages, titles, and contents.
- **Page Management**: Ability to create, read, update, and delete (CRUD) pages.

#### Should Have

- **Image Uploads**: Drag-and-drop or file selector to attach images.
- **Version History**: Access to a revision log showing past edits with the ability to restore previous versions.

#### Could Have

- **Dark/Light Mode Toggle**: High-fidelity aesthetic styling modes.
- **Export to PDF**: Download pages as standalone documents.

#### Won't Have (for this release)

- **Third-party integrations**: Syncing with Slack, Google Drive, etc.
- **Self-hosted Database Servers**: External SQL server deployments.

### Out of Scope

- Native desktop applications.

### Deployment

- Static client-side web application build.

## Constraints

## Requirements

### Functional Requirements

- **FR-01 Create Page**: User can create pages nested at any depth.
- **FR-02 Edit Page**: WYSIWYG/Markdown side-by-side editing interface.
- **FR-03 Delete Page**: Deleting a page handles children recursively (either reparenting or cascading delete).
- **FR-04 Search Page**: Live filtering results based on typing queries.
- **FR-05 Upload Image**: Inline image renders with text wrap.
- **FR-06 Version History**: Commit history created automatically on page saves.

### Non-functional Requirements
