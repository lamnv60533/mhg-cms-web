import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import apiConfig from "@crema/services/axios";
import sseService, { ImportProgressData } from "@crema/services/sseService";
import { useCallback, useEffect, useState } from "react";
import { activeTab } from "../../../modules/customerPage";
import { uploadFileApi, uploadFileAsyncApi } from "../APIHooks";

export interface ImportStats {
  totalProcessed: number;
  successCount: number;
  failureCount: number;
  errors?: string[];
}

export type ImportStatus =
  | "idle"
  | "uploading"
  | "processing"
  | "completed"
  | "failed";

interface AsyncImportResponse {
  jobId: string;
  message: string;
}

const useCustomerZalo = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [jobId, setJobId] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [currentUser, setCurrentUser] = useState("");
  const [stats, setStats] = useState<ImportStats>({
    totalProcessed: 0,
    successCount: 0,
    failureCount: 0
  });
  const [downloadLoading, setDownloadLoading] = useState(false);

  const [status, setStatus] = useState<ImportStatus>("idle");
  const infoContextView = useInfoViewActionsContext();

  // Cleanup SSE connection on unmount
  useEffect(() => {
    return () => {
      sseService.closeConnection();
    };
  }, []);

  // Original sync import function (for backward compatibility)
  const importData = async (file: File) => {
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await uploadFileApi(
        "/import/users/excel",
        infoContextView,
        formData
      );

      setLoading(false);
      return response;
    } catch (err: any) {
      setLoading(false);
      setError(err.response?.data?.message || "Import failed");
      throw err;
    }
  };

  // New async import function
  const importDataAsync = async (file: File) => {
    setLoading(true);
    setError(null);
    setStatus("uploading");
    setProgress(0);
    setCurrentUser("");
    setStats({
      totalProcessed: 0,
      successCount: 0,
      failureCount: 0
    });

    try {
      const formData = new FormData();
      formData.append("file", file);

      // Upload file and get job ID
      const response = await uploadFileAsyncApi<{ data: AsyncImportResponse }>(
        "/import/users/excel/async",
        infoContextView,
        formData
      );

      console.log("Import job response:", response);
      if (response.data?.jobId) {
        setJobId(response.data.jobId);
        setStatus("processing");

        // Start monitoring progress via SSE
        monitorProgress(response.data.jobId);
      }

      return response;
    } catch (err: any) {
      setLoading(false);
      setStatus("failed");
      setError(err.response?.data?.message || "Import failed to start");
      throw err;
    }
  };

  // Monitor import progress using SSE
  const monitorProgress = useCallback(
    (importJobId: string) => {
      const token = localStorage.getItem("token") || "";

      sseService.monitorImportJob(importJobId, token, {
        onStart: () => {
          console.log("Import processing started");
          setStatus("processing");
          setProgress(0);
        },
        onProgress: (data: ImportProgressData) => {},
        onComplete: (message: ImportProgressData) => {
          const data = message?.data?.data;

          // Show success notification
          setStatus("completed");
          setLoading(false);
          console.log("Import completed:", data);
          infoContextView.showInfo({
            title: "Thêm thành công",
            message: `Thêm dữ liệu thành công! ✓ ${data?.successCount}/${data?.totalProcessed} records đã thêm${
              data?.failureCount
                ? `, ${data?.failureCount}/${data?.totalProcessed} thất bại`
                : ""
            }`
          });
        },
        onError: (error: any) => {
          setStatus("failed");
          setLoading(false);
          setError(error.message || "Import failed");
          infoContextView.fetchError(error.message || "Import failed");
        },
        onConnectionError: (error: any) => {
          console.error("SSE connection error:", error);
          // Don't set failed status on connection errors, as it might reconnect
        }
      });
    },
    [infoContextView]
  );

  // Reset all import state
  const resetImportState = useCallback(() => {
    setLoading(false);
    setError(null);
    setJobId(null);
    setProgress(0);
    setCurrentUser("");
    setStats({
      totalProcessed: 0,
      successCount: 0,
      failureCount: 0
    });
    setStatus("idle");
    sseService.closeConnection();
  }, []);

  const handleDownload = async () => {
    try {
      setDownloadLoading(true);

      // Build query params based on active tab
      const params = new URLSearchParams();

      // Tab 0: Đức Trí - active customers
      // Tab 1: BMMHVN - active customers
      // Tab 2: Deleted customers (no tenant filter)
      if (activeTab.value === 0) {
        params.append("misa_tenant", "DUCTRI");
        params.append("is_deleted", "false");
      } else if (activeTab.value === 1) {
        params.append("misa_tenant", "BMMHVN");
        params.append("is_deleted", "false");
      } else if (activeTab.value === 2) {
        params.append("is_deleted", "true");
      }

      const response = await apiConfig.get(
        `/customer/export/excel?${params.toString()}`,
        {
          responseType: "blob"
        }
      );

      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;

      // Set filename based on active tab
      const timestamp = new Date().toISOString().split("T")[0];
      let filename = `customers_${timestamp}.xlsx`;
      if (activeTab.value === 0) {
        filename = `customers_DUCTRI_${timestamp}.xlsx`;
      } else if (activeTab.value === 1) {
        filename = `customers_BMMHVN_${timestamp}.xlsx`;
      } else if (activeTab.value === 2) {
        filename = `customers_deleted_${timestamp}.xlsx`;
      }

      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();

      // Cleanup
      link.parentNode?.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
      // You can add error notification here
    } finally {
      setDownloadLoading(false);
    }
  };

  return {
    // Original sync import
    importData,
    loading,
    error,
    downloadLoading,
    handleDownload,

    // New async import
    importDataAsync,
    jobId,
    progress,
    currentUser,
    stats,
    status,
    resetImportState
  };
};

export default useCustomerZalo;
