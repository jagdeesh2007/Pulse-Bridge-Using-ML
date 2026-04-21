# PulseBridge System Architecture

PulseBridge is a decentralized healthcare logistics platform designed to optimize organ and blood matching using Machine Learning and Offline-First principles.

## 1. High-Level Architecture Diagram

```mermaid
graph TD
    subgraph "Client Tier (Browser)"
        UI[React SPA / Tailwind CSS]
        Router[React Router]
        State[React Hooks State]
        
        subgraph "Local Services"
            ML[ML Discovery Engine]
            DB_Service[LocalDB Service]
            IDB[(IndexedDB - Local Registry)]
        end
    end

    subgraph "External Intelligence Tier"
        Gemini[Google Gemini API]
        Search[Google Search Grounding]
    end

    subgraph "Health Grid (Simulated)"
        Hospitals[Hospital Partner Nodes]
        Donors[Donor Registry]
    end

    %% Data Flow
    UI --> ML
    ML <--> DB_Service
    DB_Service <--> IDB
    ML -- "If Cache Miss & Online" --> Gemini
    Gemini -- "Simulated Grid Query" --> Hospitals
    Gemini -- "Simulated Grid Query" --> Donors
    Gemini --> ML
    ML --> UI
```

## 2. Component Breakdown

### A. Frontend Tier (React & Tailwind)
- **UI Layer**: Built with React 19 and Tailwind CSS for a high-performance, responsive interface.
- **Navigation**: Managed by `react-router-dom` with role-based routing (Donor, Hospital, Organ Center).
- **Icons**: `lucide-react` for consistent visual language.

### B. Intelligence Layer (ML Discovery Engine)
- **Gemini Integration**: Uses the `@google/genai` SDK to perform complex match probability calculations.
- **Predictive Matching**: The `calculateMatchProbability` service analyzes blood group, organ type, and location to find the best biological and logistical match.
- **Grounding**: Utilizes system instructions to simulate a federated health grid across Indian districts.

### C. Storage Layer (Offline-First Registry)
- **IndexedDB**: Implemented via the `idb` library to store "Local Registry" data.
- **Caching Strategy**: 
    1. **Check Cache**: Every search first queries the local IndexedDB.
    2. **Offline Access**: If the user is offline, the system serves previously scanned data.
    3. **Background Sync**: The "Sync Registry" feature allows users to pre-download common match data for critical offline situations.

### D. Security & Safety
- **Safety System**: Dedicated module for tracking organ transit and verifying donor/recipient compatibility.
- **Verification**: Multi-step verification process for hospital partners and donor credentials.

## 3. Data Flow Sequence

1. **User Input**: Patient details and location are entered in the Match Predictor.
2. **Cache Lookup**: The system checks the `PulseBridgeDB` (IndexedDB) for a matching `type-item-bloodGroup-location` key.
3. **Decision Point**:
    - **Cache Hit**: Result is returned instantly from local storage (0ms latency).
    - **Cache Miss (Online)**: Request is sent to Gemini API for a fresh grid scan.
    - **Cache Miss (Offline)**: User is notified that data is unavailable and prompted to check the Local Registry history.
4. **Persistence**: New results from Gemini are automatically saved to the local database for future offline use.
5. **UI Update**: Results are displayed with "Match Confidence" scores and certified hospital partners.
