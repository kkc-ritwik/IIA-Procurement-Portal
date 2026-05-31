# IIA Procurement Portal

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Java](https://img.shields.io/badge/Java-17-orange.svg)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-2.7.3-green.svg)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

**A comprehensive procurement management system with vendor portal and administrative dashboard**

[Features](#features) • [Architecture](#architecture) • [Installation](#installation) • [Documentation](#documentation)

</div>

---

## 📋 Overview

IIA Procurement Portal is a full-stack enterprise application designed to streamline procurement processes, tender management, and vendor interactions. The system provides a dual-interface approach with separate portals for vendors and administrative staff, ensuring efficient procurement workflow management.

### Key Highlights

- **Vendor Portal**: Enables vendors to view tenders, submit bids, upload documents, and track their submissions
- **Admin Portal**: Comprehensive dashboard for tender evaluation, purchase order generation, work order management, and vendor administration
- **Workflow Automation**: Automated approval workflows, email notifications, and status tracking
- **Document Management**: Secure document upload, storage, and versioning for technical and financial bids
- **Multi-tender Support**: Handles both single-bid and double-bid (two-bid) tender processes

---

## ✨ Features

### Vendor Portal
- 🔐 **Secure Authentication**: Credential-based login system with automated email notifications
- 📝 **Tender Management**: View and filter tenders by status (All, Submitted, Clarification, Pending)
- 📤 **Document Submission**: Upload technical and financial documents for tender bids
- 💬 **Clarification System**: Request and receive clarifications with complete history tracking
- 📊 **Status Tracking**: Real-time updates on tender and bid status

### Admin Portal
- 👥 **Vendor Management**: Complete vendor registration, profile management, and approval workflows
- 📋 **Tender Evaluation**: Multi-criteria evaluation system for submitted bids
- 💰 **Purchase Order Management**: Generate and track purchase orders with approval workflows
- 🏗️ **Work Order System**: Create and manage work orders for approved tenders
- 📊 **Procurement Analytics**: Comprehensive reporting and analytics dashboard
- 🔄 **Workflow Management**: Configurable approval workflows with role-based access control
- 📦 **Inventory Integration**: Track goods receipt, inspection, and returns
- 💼 **Budget Management**: Budget allocation, tracking, and approval limit enforcement

### Core Modules
- **Indent Management**: Create and approve purchase indents
- **Tender Processing**: End-to-end tender lifecycle management (Under 10 Lakh and Above 10 Lakh)
- **Quotation Management**: Vendor quotation submission and comparative analysis
- **GRN (Goods Receipt Note)**: Material receipt and quality inspection workflows
- **Asset Management**: Track assets, disposal, and auction processes
- **Contingency Purchase**: Handle emergency procurement requirements
- **Tally Integration**: Seamless integration with Tally ERP for accounting

---

## 🏗️ Architecture

### Technology Stack

#### Frontend
- **Framework**: React 18.2.0
- **UI Library**: Ant Design (antd) 6.3.5
- **State Management**: Redux Toolkit with Redux Persist
- **Styling**: Tailwind CSS 3.3.6
- **Routing**: React Router DOM 6.18.0
- **Animations**: Framer Motion 12.38.0
- **HTTP Client**: Axios 1.6.2
- **Additional Libraries**: 
  - Country-State-City for location data
  - Day.js for date manipulation
  - XLSX for Excel export functionality

#### Backend
- **Framework**: Spring Boot 2.7.3
- **Language**: Java 17
- **Build Tool**: Maven
- **ORM**: Spring Data JPA / Hibernate
- **Database**: MySQL
- **API Documentation**: Swagger (Springfox)
- **Security**: Spring Security with BCrypt password encryption
- **Validation**: Bean Validation (JSR 380)

#### Database
- **RDBMS**: MySQL
- **Schema**: Comprehensive database with 50+ tables covering:
  - User and role management
  - Vendor and department masters
  - Procurement workflows
  - Asset management
  - Goods inspection and receipt
  - Budget and approval tracking

### Project Structure

```
IIA-Procurement-Portal/
│
├── Astro-vendor-portal-main/     # React Vendor Portal (Primary Frontend)
│   ├── src/
│   │   ├── components/           # Reusable UI components
│   │   ├── pages/                # Page components (Auth, Dashboard, Route)
│   │   ├── store/                # Redux store configuration
│   │   ├── context/              # React context providers
│   │   ├── utils/                # Utility functions
│   │   └── assets/               # Static assets (images, icons)
│   ├── public/                   # Public assets
│   ├── package.json              # Dependencies and scripts
│   └── tailwind.config.js        # Tailwind CSS configuration
│
├── Frontend-test/                # React Admin Portal (Test/Development)
│   ├── src/                      # Source code for admin interface
│   ├── build/                    # Production build artifacts
│   └── package.json              # Dependencies and scripts
│
├── Backend-prod/                 # Spring Boot Backend Service
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/astro/
│   │   │   │   ├── controller/   # REST API endpoints
│   │   │   │   ├── entity/       # JPA entities (database models)
│   │   │   │   ├── repository/   # Data access layer
│   │   │   │   ├── service/      # Business logic layer
│   │   │   │   ├── util/         # Utility classes
│   │   │   │   └── dto/          # Data Transfer Objects
│   │   │   └── resources/        # Configuration files
│   │   └── test/                 # Unit and integration tests
│   ├── pom.xml                   # Maven configuration
│   ├── doc_*.txt                 # Technical documentation
│   └── database-migrations/      # Database migration scripts
│
└── Dump20260510/                 # MySQL Database Dump
    ├── astrodatabase_*.sql       # Table creation and data scripts
    └── [50+ SQL files]            # Complete database schema export

```

---

## 🚀 Installation

### Prerequisites

- **Node.js**: v16 or higher
- **npm/yarn**: Latest stable version
- **Java JDK**: 17
- **Maven**: 3.6+
- **MySQL**: 8.0 or higher
- **Git**: Latest version

### Database Setup

1. **Install MySQL** and create a new database:
   ```sql
   CREATE DATABASE astrodatabase;
   ```

2. **Import the database schema**:
   ```bash
   cd Dump20260510
   mysql -u your_username -p astrodatabase < astrodatabase_*.sql
   ```
   Or use MySQL Workbench to import all SQL files from the `Dump20260510` folder.

### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd Backend-prod
   ```

2. **Configure database connection**:
   Edit `src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/astrodatabase
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   spring.jpa.hibernate.ddl-auto=update
   ```

3. **Build and run the backend**:
   ```bash
   # Using Maven wrapper (recommended)
   ./mvnw clean install
   ./mvnw spring-boot:run
   
   # Or using system Maven
   mvn clean install
   mvn spring-boot:run
   ```

   The backend server will start on `http://localhost:8080`

### Frontend Setup (Vendor Portal)

1. **Navigate to vendor portal directory**:
   ```bash
   cd Astro-vendor-portal-main
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Configure API endpoint**:
   Edit `src/setupProxy.js` or create `.env` file:
   ```env
   REACT_APP_API_URL=http://localhost:8080/api
   ```

4. **Run the development server**:
   ```bash
   npm start
   # or
   yarn start
   ```

   The vendor portal will open at `http://localhost:3000`

### Frontend Setup (Admin Portal)

1. **Navigate to admin portal directory**:
   ```bash
   cd Frontend-test
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment**:
   Edit `.env.development.local`:
   ```env
   REACT_APP_API_BASE_URL=http://localhost:8080/api
   ```

4. **Run the development server**:
   ```bash
   npm start
   ```

   The admin portal will open at `http://localhost:3001` (different port to avoid conflict)

---

## 📖 Documentation

### API Documentation

Once the backend is running, access Swagger API documentation at:
```
http://localhost:8080/swagger-ui.html
```

### Technical Documentation

Detailed technical documentation is available in the `Backend-prod` directory:
- `doc_text.txt`: Tender evaluation process flow
- `doc_part1.txt` to `doc_part16.txt`: Module-specific documentation

### Key Workflows

#### Vendor Bid Submission Flow
1. Vendor logs in to the vendor portal
2. Views available tenders filtered by status
3. Uploads technical and financial documents
4. Submits bid and receives confirmation
5. Tracks bid status and responds to clarifications

#### Tender Evaluation Flow (Under 10 Lakh)
1. Admin views tenders ready for evaluation
2. Reviews technical bids (single/double bid process)
3. Opens financial bids for technically qualified vendors
4. Performs comparative analysis
5. Selects winning bid and generates purchase order

#### Purchase Order Generation
1. Create PO from approved tender
2. Set terms and conditions
3. Route for multi-level approval
4. Send to vendor upon final approval
5. Track PO status and delivery

---

## 🔧 Configuration

### Backend Configuration

**application.properties** key configurations:
```properties
# Server Port
server.port=8080

# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/astrodatabase
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect

# File Upload Configuration
spring.servlet.multipart.max-file-size=10MB
spring.servlet.multipart.max-request-size=10MB

# Logging
logging.level.com.astro=DEBUG
```

### Frontend Configuration

**Environment Variables**:
- `REACT_APP_API_URL`: Backend API base URL
- `REACT_APP_TIMEOUT`: API request timeout (default: 30000ms)

---

## 👥 User Roles & Permissions

| Role | Permissions |
|------|-------------|
| **Vendor** | View tenders, submit bids, upload documents, request clarifications |
| **Procurement Officer** | Create indents, initiate tenders, evaluate bids |
| **Approving Authority** | Approve/reject procurement requests, tenders, purchase orders |
| **Finance Officer** | Budget verification, financial approval |
| **Store Manager** | GRN processing, goods inspection, inventory management |
| **Admin** | User management, system configuration, report generation |

---

## 🔒 Security Features

- **Authentication**: JWT-based authentication with secure token management
- **Password Encryption**: BCrypt hashing for password storage
- **Role-Based Access Control (RBAC)**: Fine-grained permission system
- **Audit Logging**: Comprehensive audit trail for all critical operations
- **Input Validation**: Server-side and client-side validation to prevent injection attacks
- **CORS Configuration**: Configured for secure cross-origin requests

---

## 🧪 Testing

### Backend Testing
```bash
cd Backend-prod
mvn test
```

### Frontend Testing
```bash
# Vendor Portal
cd Astro-vendor-portal-main
npm test

# Admin Portal
cd Frontend-test
npm test
```

---

## 📦 Deployment

### Production Build

**Backend**:
```bash
cd Backend-prod
mvn clean package
java -jar target/backend-service-0.0.1-SNAPSHOT.jar
```

**Frontend**:
```bash
# Vendor Portal
cd Astro-vendor-portal-main
npm run build
# Deploy 'build' folder to web server

# Admin Portal
cd Frontend-test
npm run build
# Deploy 'build' folder to web server
```

### Docker Deployment (Optional)

Create `docker-compose.yml` for containerized deployment:
```yaml
version: '3.8'
services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_DATABASE: astrodatabase
      MYSQL_ROOT_PASSWORD: yourpassword
    ports:
      - "3306:3306"
  
  backend:
    build: ./Backend-prod
    ports:
      - "8080:8080"
    depends_on:
      - mysql
  
  frontend-vendor:
    build: ./Astro-vendor-portal-main
    ports:
      - "3000:80"
  
  frontend-admin:
    build: ./Frontend-test
    ports:
      - "3001:80"
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style Guidelines
- **Java**: Follow Google Java Style Guide
- **JavaScript/React**: Use ESLint with Airbnb config
- **Naming**: Use meaningful and descriptive names
- **Comments**: Document complex business logic

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🐛 Known Issues

- File upload size limited to 10MB (configurable in backend)
- Email notifications require SMTP configuration
- Excel export may have performance issues with large datasets (>10000 rows)

---

## 🗺️ Roadmap

- [ ] Mobile app for vendor portal
- [ ] Real-time notifications using WebSocket
- [ ] Advanced analytics dashboard with charts
- [ ] Integration with Government e-Marketplace (GeM)
- [ ] Multi-language support
- [ ] Automated testing suite expansion
- [ ] Performance optimization for large-scale deployments

---

## 📞 Support

For support, please email: support@iia-procurement.com

Or create an issue in the [GitHub repository](https://github.com/kkc-ritwik/IIA-Portal/issues).

---

## 👨‍💻 Authors

- **Development Team** - Initial work and maintenance

---

## 🙏 Acknowledgments

- Ant Design team for the excellent UI component library
- Spring Boot community for the robust framework
- All contributors who have helped shape this project

---

<div align="center">

**Made with ❤️ for efficient procurement management**

⭐ Star this repository if you find it helpful!

</div>
