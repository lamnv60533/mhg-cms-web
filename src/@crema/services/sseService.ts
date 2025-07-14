import { baseURL } from "@crema/constants/AppConst";

// {
//     "jobId": "e091a29b-cf5e-4061-912a-09a14239dc97",
//     "type": "progress",
//     "timestamp": "2025-07-14T03:42:23.052Z",
//     "data": {
//         "progress": 100,
//         "currentUser": "190020",
//         "totalProcessed": 3,
//         "successCount": 2,
//         "failureCount": 0,
//         "message": "Processing user 3/3: 190020"
//     }
// }
export interface ImportProgressData {
  jobId: string;
  type: "progress" | "completed" | "failed";
  timestamp: string;
  data: {
    data: {
      progress: number;
      currentUser: string;
      totalProcessed: number;
      successCount: number;
      failureCount: number;
      message?: string; // Optional message for additional context
    };
  };
}

export interface SSECallbacks {
  onStart?: () => void;
  onProgress?: (data: ImportProgressData) => void;
  onComplete?: (data: ImportProgressData) => void;
  onError?: (error: any) => void;
  onConnectionError?: (error: any) => void;
}

class SSEService {
  private eventSource: EventSource | null = null;
  private reconnectTimeout: NodeJS.Timeout | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;

  createEventSource(url: string, token: string): EventSource {
    // Add auth token to URL as query parameter for SSE
    const urlWithToken = `${url}${url.includes("?") ? "&" : "?"}token=${encodeURIComponent(token)}`;
    return new EventSource(urlWithToken);
  }

  monitorImportJob(
    jobId: string,
    token: string,
    callbacks: SSECallbacks
  ): void {
    try {
      // Close existing connection if any
      this.closeConnection();

      // Reset reconnect attempts
      this.reconnectAttempts = 0;
      // Create SSE connection
      const url = baseURL.replace("/v1", "");
      const sseUrl = `${url}/sse/import-jobs/${jobId}`;

      this.eventSource = this.createEventSource(sseUrl, token);

      console.log("Connecting to SSE:", sseUrl);
      // Handle connection open
      this.eventSource.onopen = () => {
        console.log("SSE connection established for job:", jobId);
        this.reconnectAttempts = 0;
      };

      this.eventSource.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data) as ImportProgressData;
          console.log("SSE message received:", data);

          // Call appropriate callback based on message type
          switch (data.type) {
            case "progress":
              callbacks.onProgress?.(data);
              break;
            case "completed":
              callbacks.onComplete?.(data);
              this.closeConnection(); // Close connection on completion
              break;
            case "failed":
              callbacks.onError?.(data);
              this.closeConnection(); // Close connection on failure
              break;
            default:
              console.warn("Unknown SSE message type:", data.type);
          }

          // Handle different event types based on data
        } catch (error) {
          console.error("Error parsing SSE message:", error);
          callbacks.onError?.(error);
        }
      };

      // // Handle 'started' event
      // this.eventSource.addEventListener("started", (event) => {
      //   console.log("Import started:", event.data);
      //   callbacks.onStart?.();
      // });

      // // Handle 'progress' event
      // this.eventSource.addEventListener("progress", (event) => {
      //   try {
      //     const data = JSON.parse(event.data) as ImportProgressData;
      //     console.log("Import progress:", data);
      //     callbacks.onProgress?.(data);
      //   } catch (error) {
      //     console.error("Error parsing progress data:", error);
      //   }
      // });

      // // Handle 'completed' event
      // this.eventSource.addEventListener("completed", (event) => {
      //   try {
      //     const data = JSON.parse(event.data) as ImportProgressData;
      //     console.log("Import completed:", data);
      //     callbacks.onComplete?.(data);
      //     this.closeConnection();
      //   } catch (error) {
      //     console.error("Error parsing completion data:", error);
      //   }
      // });

      // // Handle 'failed' event
      // this.eventSource.addEventListener("failed", (event) => {
      //   try {
      //     const errorData = JSON.parse(event.data);
      //     console.error("Import failed:", errorData);
      //     callbacks.onError?.(errorData);
      //     this.closeConnection();
      //   } catch (error) {
      //     console.error("Error parsing error data:", error);
      //     callbacks.onError?.({ message: "Import failed" });
      //   }
      // });

      // // Handle connection errors
      // this.eventSource.onerror = (error) => {
      //   console.error("SSE connection error:", error);

      //   if (this.eventSource?.readyState === EventSource.CLOSED) {
      //     console.log("SSE connection closed, attempting reconnect...");
      //     this.attemptReconnect(jobId, token, callbacks);
      //   } else {
      //     callbacks.onConnectionError?.(error);
      //   }
      // };
    } catch (error) {
      console.error("Error setting up SSE monitoring:", error);
      callbacks.onError?.(error);
    }
  }

  private attemptReconnect(
    jobId: string,
    token: string,
    callbacks: SSECallbacks
  ): void {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.error("Max reconnection attempts reached");
      callbacks.onConnectionError?.({
        message: "Connection lost. Please refresh the page."
      });
      return;
    }

    this.reconnectAttempts++;
    const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 10000);

    console.log(
      `Reconnecting in ${delay}ms... (attempt ${this.reconnectAttempts})`
    );

    this.reconnectTimeout = setTimeout(() => {
      this.monitorImportJob(jobId, token, callbacks);
    }, delay);
  }

  closeConnection(): void {
    if (this.eventSource) {
      console.log("Closing SSE connection");
      this.eventSource.close();
      this.eventSource = null;
    }

    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout);
      this.reconnectTimeout = null;
    }
  }

  isConnected(): boolean {
    return this.eventSource?.readyState === EventSource.OPEN;
  }
}

// Export singleton instance
export default new SSEService();
