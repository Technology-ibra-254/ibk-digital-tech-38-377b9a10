import { useEffect, useRef, useState } from "react";
import { X, Download, ShieldCheck, ShieldAlert, Smartphone, Settings, RefreshCw, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface ApkDownloadModalProps {
  open: boolean;
  onClose: () => void;
  url: string;
  filename: string;
  totalSize?: number;
  appName: string;
  appIcon: string;
}

// Lovable-hosted origin that always serves /__l5e/ CDN assets (CORS: *)
const ASSET_FALLBACK_ORIGIN = "https://ibk-digital-tech-38.lovable.app";

const formatBytes = (bytes: number) => {
  if (!bytes) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${(bytes / Math.pow(k, i)).toFixed(i === 0 ? 0 : 1)} ${sizes[i]}`;
};

const formatTime = (s: number) => {
  if (!isFinite(s) || s <= 0) return "—";
  if (s < 60) return `${Math.ceil(s)} sec`;
  const m = Math.floor(s / 60);
  const sec = Math.ceil(s % 60);
  return `${m} min ${sec} sec`;
};

const ApkDownloadModal = ({
  open,
  onClose,
  url,
  filename,
  totalSize,
  appName,
  appIcon,
}: ApkDownloadModalProps) => {
  const [received, setReceived] = useState(0);
  const [total, setTotal] = useState(totalSize || 0);
  const [status, setStatus] = useState<"downloading" | "verifying" | "ready" | "error">("downloading");
  const [speed, setSpeed] = useState(0);
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [directUrl, setDirectUrl] = useState<string | null>(null);
  const [verified, setVerified] = useState<boolean | null>(null);
  const [finalSize, setFinalSize] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const lastTickRef = useRef<{ t: number; r: number }>({ t: 0, r: 0 });

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    setReceived(0);
    setSpeed(0);
    setSaved(false);
    setStatus("downloading");
    setBlobUrl(null);
    setVerified(null);
    setNote(null);
    setFinalSize(0);
    lastTickRef.current = { t: performance.now(), r: 0 };

    (async () => {
      // Absolute Lovable CDN origin serves the APK with CORS: * everywhere,
      // so streaming progress works on custom domains too. Relative path is
      // the fallback for local/preview environments.
      const absolute = url.startsWith("/__l5e/")
        ? `${ASSET_FALLBACK_ORIGIN}${url}`
        : new URL(url, window.location.origin).href;
      const candidates = url.startsWith("/__l5e/") ? [absolute, url] : [url];
      setDirectUrl(absolute);

      try {
        let res: Response | null = null;
        let lastErr: unknown = null;
        for (const candidate of candidates) {
          try {
            const r = await fetch(candidate, { signal: ctrl.signal, mode: "cors" });
            if (r.ok && r.body) {
              res = r;
              break;
            }
            lastErr = new Error(`HTTP ${r.status}`);
          } catch (err) {
            if ((err as Error).name === "AbortError") throw err;
            lastErr = err;
          }
        }
        if (!res || !res.body) throw lastErr || new Error("Download failed");

        const len = Number(res.headers.get("content-length")) || totalSize || 0;
        if (len) setTotal(len);

        const reader = res.body.getReader();
        const chunks: Uint8Array[] = [];
        let got = 0;
        // eslint-disable-next-line no-constant-condition
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value) {
            chunks.push(value);
            got += value.length;
            const now = performance.now();
            const dt = (now - lastTickRef.current.t) / 1000;
            if (dt > 0.25) {
              setSpeed((got - lastTickRef.current.r) / dt);
              lastTickRef.current = { t: now, r: got };
            }
            setReceived(got);
          }
        }
        if (cancelled) return;

        const blob = new Blob(chunks as BlobPart[], { type: "application/vnd.android.package-archive" });
        setStatus("verifying");
        const bytes = await blob.arrayBuffer();
        if (cancelled) return;

        const size = bytes.byteLength;
        setFinalSize(size);
        const expected = totalSize || len || 0;
        const sizeOk = expected ? size === expected : size > 1_000_000;
        const head = new Uint8Array(bytes.slice(0, 4));
        const zipOk = head[0] === 0x50 && head[1] === 0x4b && head[2] === 0x03 && head[3] === 0x04;

        if (!sizeOk || !zipOk) {
          setVerified(false);
          setStatus("error");
          setNote(
            !zipOk
              ? "The downloaded file is not a valid APK archive."
              : `Size mismatch: got ${formatBytes(size)}, expected ${formatBytes(expected)}.`
          );
          toast.error("Download incomplete — please try again");
          return;
        }

        setVerified(true);
        setBlobUrl(URL.createObjectURL(blob));
        setStatus("ready");
        toast.success(`${appName} downloaded (${formatBytes(size)})`);
      } catch (e) {
        if (cancelled || (e as Error).name === "AbortError") return;
        // Streaming unavailable — still let the user save the real file.
        setDirectUrl(absolute);
        setStatus("ready");
        setVerified(null);
        setFinalSize(totalSize || 0);
        setNote("Progress tracking unavailable here — tap Install to save the APK.");
      }
    })();

    return () => {
      cancelled = true;
      ctrl.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, url]);

  useEffect(() => {
    return () => {
      if (blobUrl) URL.revokeObjectURL(blobUrl);
    };
  }, [blobUrl]);

  // Auto-open the Android install dialog as soon as the file is ready.
  // A blob URL with the APK MIME type lets Android Chrome route it straight
  // to the package installer instead of only saving it to Downloads.
  useEffect(() => {
    if (status !== "ready" || saved) return;
    const t = setTimeout(() => {
      if (blobUrl) {
        // Prefer opening the local blob — this triggers the install/update prompt.
        const newWindow = window.open(blobUrl, "_blank");
        if (!newWindow) {
          // Pop-up blocked or unsupported: fall back to a regular download.
          const a = document.createElement("a");
          a.href = blobUrl;
          a.download = filename;
          a.rel = "noopener";
          document.body.appendChild(a);
          a.click();
          a.remove();
        }
      } else {
        const href = directUrl || url;
        if (!href) return;
        const a = document.createElement("a");
        a.href = href;
        a.download = filename;
        a.rel = "noopener";
        document.body.appendChild(a);
        a.click();
        a.remove();
      }
      setSaved(true);
      toast.success("Opening Android installer…");
    }, 400);
    return () => clearTimeout(t);
  }, [status, saved, blobUrl, directUrl, url, filename]);

  if (!open) return null;

  const percent = total ? Math.min(100, (received / total) * 100) : 0;
  const eta = speed > 0 ? Math.max(0, total - received) / speed : 0;

  const handleCancel = () => {
    abortRef.current?.abort();
    onClose();
  };

  // User-gesture install — try to open the APK installer first, then fall
  // back to a plain download if the browser blocks the open.
  const handleInstall = () => {
    const href = blobUrl || directUrl || url;
    if (!href) return;
    if (blobUrl) {
      const newWindow = window.open(blobUrl, "_blank");
      if (newWindow) {
        setSaved(true);
        toast.success("Opening Android installer…");
        return;
      }
    }
    const a = document.createElement("a");
    a.href = href;
    a.download = filename;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setSaved(true);
    toast.success("Saved APK — open it from your downloads to install");
  };

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md bg-[#f3f3f3] dark:bg-[#202020] text-[#1a1a1a] dark:text-white rounded-xl shadow-2xl overflow-hidden border border-black/10 dark:border-white/10 font-[Segoe_UI,system-ui,sans-serif]">
        {/* Title bar */}
        <div className="flex items-center justify-between px-4 h-9 bg-[#e8e8e8] dark:bg-[#2b2b2b] border-b border-black/5 dark:border-white/5">
          <div className="text-[12px] font-semibold tracking-tight">
            {status === "ready" ? "Install" : "Downloading"}
          </div>
          <button
            onClick={handleCancel}
            aria-label="Close"
            className="w-8 h-7 -mr-2 flex items-center justify-center hover:bg-[#e81123] hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="p-5">
          <div className="flex items-start gap-3 mb-4">
            <img src={appIcon} alt="" className="w-11 h-11 rounded-md object-cover ring-1 ring-black/10 dark:ring-white/10" />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold truncate">{appName}</p>
              <p className="text-[11px] text-black/60 dark:text-white/60 truncate">
                {filename} · {formatBytes(finalSize || total || totalSize || 0)}
              </p>
            </div>
          </div>

          {/* Progress row */}
          <div className="mb-2 flex items-center justify-between text-[11px] tabular-nums">
            <span className="text-black/70 dark:text-white/70">
              {status === "downloading" &&
                `${formatBytes(received)} of ${total ? formatBytes(total) : "?"} · ${formatBytes(speed)}/s`}
              {status === "verifying" && "Verifying file…"}
              {status === "ready" && (verified ? "Download complete · Verified" : "Ready")}
              {status === "error" && "Download failed"}
            </span>
            <span className="text-black/50 dark:text-white/50">
              {status === "downloading" ? formatTime(eta) : ""}
            </span>
          </div>

          {/* Bar */}
          <div className="relative h-2 w-full bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
            <div
              className={`absolute inset-y-0 left-0 rounded-full transition-[width] duration-200 ease-out ${
                status === "error" ? "bg-[#c42b1c]" : status === "ready" ? "bg-[#107c10]" : "bg-[#0067c0]"
              }`}
              style={{ width: `${status === "downloading" ? percent : 100}%` }}
            />
          </div>

          {status === "verifying" && (
            <div className="mt-4 flex items-center gap-2 text-[12px] text-black/70 dark:text-white/70">
              <Loader2 className="w-4 h-4 text-[#0067c0] animate-spin" /> Checking the file is complete…
            </div>
          )}

          {status === "error" && (
            <div className="mt-4 border border-[#c42b1c]/40 rounded-lg bg-[#c42b1c]/5 p-3">
              <div className="flex items-center gap-2 mb-1">
                <ShieldAlert className="w-4 h-4 text-[#c42b1c]" />
                <p className="text-[13px] font-semibold text-[#c42b1c]">Download failed</p>
              </div>
              <p className="text-[12px] text-black/70 dark:text-white/70">{note || "Please check your connection and try again."}</p>
            </div>
          )}

          {/* Ready → install / update */}
          {status === "ready" && (
            <div className="mt-4 border border-black/10 dark:border-white/10 rounded-lg bg-white dark:bg-[#2b2b2b] p-4">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck className="w-4 h-4 text-[#107c10]" />
                <p className="text-[13px] font-semibold">
                  {verified ? `Verified · ${formatBytes(finalSize)}` : "Ready to install"}
                </p>
              </div>
              <p className="text-[12px] text-black/70 dark:text-white/70">
                Tap <strong>Install</strong> below. If {appName} is already on your phone, Android will show
                <strong> Update</strong> instead and keep your data.
              </p>
              {note && <p className="mt-2 text-[11px] text-black/55 dark:text-white/55">{note}</p>}

              {saved && (
                <ol className="mt-3 space-y-2">
                  {[
                    { icon: Settings, text: 'If Android blocks it, allow "Install unknown apps" for your browser.' },
                    { icon: ShieldCheck, text: 'Play Protect may scan it — choose "Install anyway".' },
                    { icon: Smartphone, text: `Open ${appName} from your app drawer.` },
                  ].map((s, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-0.5 w-5 h-5 flex-shrink-0 rounded-full bg-[#0067c0] text-white text-[10px] font-bold flex items-center justify-center">
                        {i + 1}
                      </span>
                      <s.icon className="w-3.5 h-3.5 mt-1 flex-shrink-0 text-black/50 dark:text-white/50" />
                      <span className="text-[12px] leading-snug text-black/75 dark:text-white/75">{s.text}</span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}

          {/* Footer actions */}
          <div className="mt-5 flex items-center justify-between gap-3">
            <div className="text-[11px] text-black/60 dark:text-white/60 tabular-nums font-semibold">
              {status === "downloading"
                ? `Downloading… ${Math.floor(percent)}%`
                : status === "verifying"
                ? "100% · Verifying…"
                : status === "ready"
                ? "100% · Complete"
                : ""}
            </div>

            <div className="flex items-center gap-2">
              {status === "ready" && (
                <button
                  onClick={handleInstall}
                  className="inline-flex items-center gap-1.5 h-9 px-4 text-[12px] font-semibold rounded-md bg-[#0067c0] hover:bg-[#005ba1] text-white transition-colors"
                >
                  {saved ? <RefreshCw className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                  {saved ? "Install again" : "Install / Update"}
                </button>
              )}
              <button
                onClick={handleCancel}
                className="h-9 px-3 text-[12px] font-semibold rounded-md bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 transition-colors"
              >
                {status === "ready" ? "Close" : "Cancel"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApkDownloadModal;
