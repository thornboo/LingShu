import { IPC_CHANNELS } from '@shared/types';
import { type BrowserWindow, ipcMain } from 'electron';

export function registerWindowHandlers(mainWindow: BrowserWindow): () => void {
  /**
   * Safely execute window operations, checking whether the window is destroyed.
   * Prevent race conditions during window close from throwing.
   */
  const safeWindowOperation = <T>(operation: () => T): T | undefined => {
    if (mainWindow.isDestroyed()) {
      return undefined;
    }
    return operation();
  };

  // Minimize window
  ipcMain.handle(IPC_CHANNELS.WINDOW_MINIMIZE, () => {
    safeWindowOperation(() => mainWindow.minimize());
  });

  // Maximize/restore window
  ipcMain.handle(IPC_CHANNELS.WINDOW_MAXIMIZE, () => {
    safeWindowOperation(() => {
      if (mainWindow.isMaximized()) {
        mainWindow.restore();
      } else {
        mainWindow.maximize();
      }
    });
  });

  // Close window
  ipcMain.handle(IPC_CHANNELS.WINDOW_CLOSE, () => {
    safeWindowOperation(() => mainWindow.close());
  });

  // Check if maximized
  ipcMain.handle(IPC_CHANNELS.WINDOW_IS_MAXIMIZED, () => {
    return safeWindowOperation(() => mainWindow.isMaximized()) ?? false;
  });

  // Open DevTools
  ipcMain.handle(IPC_CHANNELS.WINDOW_OPEN_DEVTOOLS, () => {
    safeWindowOperation(() => mainWindow.webContents.openDevTools());
  });

  // Maximize/unmaximize event handlers
  const handleMaximize = () => {
    safeWindowOperation(() => {
      mainWindow.webContents.send(IPC_CHANNELS.WINDOW_MAXIMIZED_CHANGED, true);
    });
  };

  const handleUnmaximize = () => {
    safeWindowOperation(() => {
      mainWindow.webContents.send(IPC_CHANNELS.WINDOW_MAXIMIZED_CHANGED, false);
    });
  };

  // Listen for maximize/unmaximize events and notify renderer
  mainWindow.on('maximize', handleMaximize);
  mainWindow.on('unmaximize', handleUnmaximize);

  // Return cleanup function to remove handlers when window is closed
  return () => {
    ipcMain.removeHandler(IPC_CHANNELS.WINDOW_MINIMIZE);
    ipcMain.removeHandler(IPC_CHANNELS.WINDOW_MAXIMIZE);
    ipcMain.removeHandler(IPC_CHANNELS.WINDOW_CLOSE);
    ipcMain.removeHandler(IPC_CHANNELS.WINDOW_IS_MAXIMIZED);
    ipcMain.removeHandler(IPC_CHANNELS.WINDOW_OPEN_DEVTOOLS);
    // Only remove event listeners if the window is not destroyed.
    if (!mainWindow.isDestroyed()) {
      mainWindow.off('maximize', handleMaximize);
      mainWindow.off('unmaximize', handleUnmaximize);
    }
  };
}
