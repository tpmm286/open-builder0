import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { ConfirmationDialogHost } from "./components/ConfirmationDialogHost";
import { TooltipProvider } from "./components/ui/tooltip";
import { Toaster } from "./components/ui/sonner";
import { LocaleDirectionProvider } from "./components/LocaleDirectionProvider";
import "./index.css";

async function bootstrap() {
  // Desktop loads and installs the proxy before React effects can make network
  // calls. Ordinary web builds avoid downloading native interception code.
  if ("__TAURI_INTERNALS__" in window) {
    const { installProxy } = await import("./lib/infra/proxy");
    installProxy();
  }

  const { startProjectArchiveLifecycle } =
    await import("./lib/project-archives/service");
  const stopProjectArchives = startProjectArchiveLifecycle();
  import.meta.hot?.dispose(stopProjectArchives);

  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <LocaleDirectionProvider>
        <TooltipProvider>
          <ConfirmationDialogHost />
          <App />
          <Toaster />
        </TooltipProvider>
      </LocaleDirectionProvider>
    </StrictMode>,
  );
}

void bootstrap();
