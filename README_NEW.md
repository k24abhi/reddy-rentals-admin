# Reddy Rentals Admin Dashboard

A comprehensive admin dashboard for managing rental properties, tenant applications, amenities, and permissions built with Vue.js 3, TypeScript, and Tailwind CSS.

## Features

### 🏠 **Properties Management**
- Add, edit, and delete rental properties
- Upload property images
- Set rent, deposit, and property details
- Assign amenities to properties
- Mark properties as available/occupied

### 📋 **Tenant Applications**
- View all tenant applications sorted by newest first
- Review detailed application information
- Download uploaded documents (ID proof, agreements, etc.)
- Accept or reject applications
- Auto-generated email notifications to applicants

### 🎯 **Amenities Management**
- Create and manage property amenities
- Add descriptions and emoji icons
- Assign amenities to multiple properties

### 🔐 **Permissions Management**
- Create custom permissions with resource and action controls
- Assign permissions to admin users
- Role-based access control

### 📧 **Email Automation**
- Automatic email notifications for application decisions
- Configurable email templates
- Professional acceptance and rejection messages

## Tech Stack

- **Frontend Framework**: Vue.js 3 with Composition API
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Heroicons
- **State Management**: Pinia
- **Routing**: Vue Router
- **Build Tool**: Vite
- **HTTP Client**: Fetch API

## Prerequisites

- Node.js 20.19.0 or higher
- npm or yarn package manager
- Backend API server (see API Integration section)

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd reddy-rentals-admin
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Copy the example environment file and configure your settings:
```bash
cp .env.example .env
```

Edit `.env` file:
```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3000/api

# Application Configuration
VITE_APP_NAME=Reddy Rentals Admin
VITE_APP_VERSION=1.0.0
```

### 4. Development Server
Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 5. Build for Production
```bash
npm run build
```

### 6. Preview Production Build
```bash
npm run preview
```

## API Integration

This frontend application requires a backend API server. The API should provide the following endpoints:

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Admin logout

### Applications
- `GET /api/applications` - Get tenant applications (paginated)
- `GET /api/applications/:id` - Get specific application
- `POST /api/applications/:id/accept` - Accept application
- `POST /api/applications/:id/reject` - Reject application
- `GET /api/documents/:id/download` - Download application document

### Properties
- `GET /api/properties` - Get properties (paginated)
- `POST /api/properties` - Create property
- `PUT /api/properties/:id` - Update property
- `DELETE /api/properties/:id` - Delete property

### Amenities
- `GET /api/amenities` - Get all amenities
- `POST /api/amenities` - Create amenity
- `PUT /api/amenities/:id` - Update amenity
- `DELETE /api/amenities/:id` - Delete amenity

### Permissions
- `GET /api/permissions` - Get all permissions
- `POST /api/permissions` - Create permission
- `PUT /api/permissions/:id` - Update permission
- `DELETE /api/permissions/:id` - Delete permission
- `GET /api/admin/users` - Get admin users
- `PUT /api/admin/users/:id/permissions` - Update user permissions

## Project Structure

```
src/
├── assets/           # Static assets and CSS
├── components/       # Reusable Vue components
│   ├── AppLayout.vue
│   ├── ApplicationDetailModal.vue
│   ├── PropertyFormModal.vue
│   ├── AmenityFormModal.vue
│   ├── PermissionFormModal.vue
│   └── UserPermissionsModal.vue
├── services/         # API service layer
│   └── api.ts
├── stores/           # Pinia stores
│   ├── counter.ts    # Auth store
│   ├── applications.ts
│   ├── properties.ts
│   ├── amenities.ts
│   └── permissions.ts
├── types/            # TypeScript type definitions
│   └── index.ts
├── views/            # Page components
│   ├── LoginView.vue
│   ├── ApplicationsView.vue
│   ├── PropertiesView.vue
│   ├── AmenitiesView.vue
│   └── PermissionsView.vue
├── router/           # Vue Router configuration
│   └── index.ts
├── App.vue           # Root component
└── main.ts           # Application entry point
```

## Getting Started

1. Install dependencies: `npm install`
2. Copy environment file: `cp .env.example .env`
3. Configure your API URL in `.env`
4. Start development server: `npm run dev`
5. Open http://localhost:5173 in your browser

## License

This project is proprietary software for Reddy Rentals.
