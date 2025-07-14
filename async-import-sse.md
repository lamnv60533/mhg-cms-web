# Async Import with Server-Sent Events (SSE)

## Overview
The async import feature allows you to upload Excel files for processing without waiting for the entire import to complete. The server returns immediately with a job ID, and you can monitor the progress through Server-Sent Events (SSE).

## Endpoints

### 1. Async Import Endpoint
```
POST /api/v1/import/users/excel/async
```

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Authentication: Required (Bearer token)
- Body: Excel file with columns "STT" and "Mã khách hàng"

**Response (202 Accepted):**
```json
{
  "jobId": "uuid-v4",
  "message": "Import job has been queued and will be processed shortly",
  "sseUrl": "/api/sse/import-jobs/{jobId}"
}
```

### 2. SSE Progress Monitoring
```
GET /api/sse/import-jobs/{jobId}
```

**Request:**
- Method: `GET` (SSE connection)
- Authentication: Required (Bearer token)

**Event Types:**
- `started`: Job has started processing
- `progress`: Progress update with current user being processed
- `completed`: Job completed successfully
- `failed`: Job failed with error

**Event Data Structure:**
```typescript
{
  jobId: string;
  type: 'started' | 'progress' | 'completed' | 'failed';
  timestamp: string;
  data: {
    totalProcessed?: number;
    successCount?: number;
    failureCount?: number;
    currentUser?: string;
    errors?: string[];
    progress?: number; // percentage (0-100)
    message?: string;
  };
}
```

## Usage Examples

### 1. Submit Async Import Job
```bash
curl -X POST http://localhost:3001/api/v1/import/users/excel/async \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "file=@/path/to/users.xlsx"
```

### 2. Monitor Job Progress with SSE
```bash
# Using curl to monitor SSE events
curl -N -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3001/api/sse/import-jobs/{jobId}
```

### 3. JavaScript Client Example
```javascript
// Submit import job
async function submitImportJob(file, token) {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch('/api/v1/import/users/excel/async', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`
    },
    body: formData
  });

  return await response.json();
}

// Monitor job progress
function monitorJobProgress(jobId, token) {
  const eventSource = new EventSource(
    `/api/sse/import-jobs/${jobId}`,
    {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    }
  );

  eventSource.addEventListener('started', (event) => {
    const data = JSON.parse(event.data);
    console.log('Import started:', data.data.message);
  });

  eventSource.addEventListener('progress', (event) => {
    const data = JSON.parse(event.data);
    console.log(`Progress: ${data.data.progress}% - Processing: ${data.data.currentUser}`);
  });

  eventSource.addEventListener('completed', (event) => {
    const data = JSON.parse(event.data);
    console.log('Import completed:', data.data.message);
    eventSource.close();
  });

  eventSource.addEventListener('failed', (event) => {
    const data = JSON.parse(event.data);
    console.error('Import failed:', data.data.message);
    eventSource.close();
  });

  eventSource.onerror = (error) => {
    console.error('SSE connection error:', error);
    eventSource.close();
  };

  return eventSource;
}

// Usage
async function handleFileImport() {
  const file = document.getElementById('fileInput').files[0];
  const token = 'YOUR_AUTH_TOKEN';

  // Submit job
  const { jobId, sseUrl } = await submitImportJob(file, token);
  console.log('Job submitted:', jobId);

  // Monitor progress
  monitorJobProgress(jobId, token);
}
```

## Architecture

### Components:
1. **Import Controller**: Handles async import requests
2. **Import Service**: Queues jobs using Bull
3. **Import Processor**: Processes jobs asynchronously
4. **SSE Service**: Manages event broadcasting
5. **SSE Controller**: Provides SSE endpoints

### Flow:
1. User uploads Excel file to async endpoint
2. Server validates file and queues job with Bull
3. Server returns job ID immediately
4. Bull processor picks up job and starts processing
5. Processor sends progress updates via SSE Service
6. Client monitors progress through SSE connection

## Benefits
- No timeout issues for large files
- Real-time progress monitoring
- Better user experience
- Scalable architecture
- Can process multiple imports concurrently

## Configuration
The system uses Redis for both Bull queue and caching. Configure Redis connection in your environment:

```env
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_URL=redis://localhost:6379
REDISCLOUD_URL=redis://localhost:6379
```

## Error Handling
- Invalid Excel format returns 400 Bad Request
- Authentication failures return 401 Unauthorized
- Failed job processing sends 'failed' SSE event
- Individual user import failures are tracked and reported