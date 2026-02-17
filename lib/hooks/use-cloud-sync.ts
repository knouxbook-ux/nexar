/**
 * Hook لاستخدام خدمة المزامنة السحابية
 * يوفر واجهة سهلة للمزامنة والنسخ الاحتياطي
 */

import { useState, useCallback } from "react";
import { cloudSyncService, SyncStatus, SyncOptions } from "@/lib/services/cloud-sync-service";

export function useCloudSync() {
  const [status, setStatus] = useState<SyncStatus>({
    isSyncing: false,
    lastSyncTime: null,
    syncedFiles: 0,
    totalFiles: 0,
    storageUsed: 0,
    encryptionEnabled: true,
  });
  const [error, setError] = useState<string | null>(null);

  const startSync = useCallback(async () => {
    try {
      setError(null);
      setStatus((prev) => ({ ...prev, isSyncing: true }));
      await cloudSyncService.startSync();
      const result = cloudSyncService.getStatus();
      setStatus(result);
      return result;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to start sync";
      setError(message);
      setStatus((prev) => ({ ...prev, isSyncing: false }));
      throw err;
    }
  }, []);

  const getSyncStatus = useCallback(() => {
    try {
      setError(null);
      const result = cloudSyncService.getStatus();
      setStatus(result);
      return result;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to get sync status";
      setError(message);
      return status;
    }
  }, [status]);

  const updateSyncOptions = useCallback(async (options: Partial<SyncOptions>) => {
    try {
      setError(null);
      await cloudSyncService.updateSyncOptions(options);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to update sync options";
      setError(message);
      throw err;
    }
  }, []);

  return {
    status,
    error,
    startSync,
    getSyncStatus,
    updateSyncOptions,
  };
}
