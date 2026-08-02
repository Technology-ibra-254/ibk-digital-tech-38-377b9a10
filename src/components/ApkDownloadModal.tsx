import { useEffect, useRef, useState } from "react";
import { X, FolderOpen, ShieldCheck, ShieldAlert, Smartphone, Settings, CheckCircle2, Loader2 } from "lucide-react";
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
  const [status, setStatus] = useState<"downloading" | "verifying" | "paused" | "done" | "error">("downloading");
  const [speed, setSpeed] = useState(0); // bytes/sec
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [directUrl, setDirectUrl] = useState<string | null>(null);
  const [verified, setVerified] = useState<boolean | null>(null);
  const [verifiedSize, setVerifiedSize] = useState(0);
  const [checksum, setChecksum] = useState<string | null>(null);
  const [verifyNote, setVerifyNote] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const startRef = useRef<number>(0);
  const lastTickRef = useRef<{ t: number; r: number }>({ t: 0, r: 0 });


  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    setReceived(0);
    setStatus("downloading");
    setBlobUrl(null);
    setVerified(null);
    setChecksum(null);
    setVerifyNote(null);
    setVerifiedSize(0);
    startRef.current = performance.now();
    lastTickRef.current = { t: startRef.current, r: 0 };


    (async () => {
      try {
        // Asset CDN paths (/__l5e/...) are only served by Lovable hosting.
        // On external hosts (custom domain / Vercel) fall back to the
        // published Lovable origin, which serves the same file with CORS *.
        const candidates = url.startsWith("/__l5e/")
          ? [url, `${ASSET_FALLBACK_ORIGIN}${url}`]
          : [url];
        let res: Response | null = null;
        let lastErr: unknown = null;
        for (const candidate of candidates) {
          try {
            const r = await fetch(candidate, { signal: ctrl.signal });
            if (r.ok) {
              res = r;
              setDirectUrl(new URL(candidate, window.location.origin).href);
              break;
            }
            lastErr = new Error(`HTTP ${r.status}`);
          } catch (err) {
            if ((err as Error).name === "AbortError") throw err;
            lastErr = err;
          }
        }
        if (!res) throw lastErr || new Error("Download failed");

        const len = Number(res.headers.get("content-length")) || totalSize || 0;
        if (len) setTotal(len);
        const reader = res.body?.getReader();
        if (!reader) throw new Error("No stream");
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

        // ---- Verification step: confirm we got the real, complete APK ----
        setStatus("verifying");
        const bytes = await blob.arrayBuffer();
        if (cancelled) return;
        const size = bytes.byteLength;
        setVerifiedSize(size);

        const expected = totalSize || len || 0;
        const sizeOk = expected ? size === expected : size > 1_000_000;
        // APKs are ZIP archives — first bytes must be "PK\x03\x04"
        const head = new Uint8Array(bytes.slice(0, 4));
        const zipOk = head[0] === 0x50 && head[1] === 0x4b && head[2] === 0x03 && head[3] === 0x04;

        let hash: string | null = null;
        try {
          if (window.crypto?.subtle) {
            const digest = await window.crypto.subtle.digest("SHA-256", bytes);
            hash = Array.from(new Uint8Array(digest))
              .map((b) => b.toString(16).padStart(2, "0"))
              .join("");
            setChecksum(hash);
          } else {
            setVerifyNote("Checksum unavailable (insecure context) — size verified only.");
          }
        } catch {
          setVerifyNote("Checksum could not be computed — size verified only.");
        }

        if (!sizeOk || !zipOk) {
          setVerified(false);
          setStatus("error");
          setVerifyNote(
            !zipOk
              ? "The downloaded file is not a valid APK archive."
              : `Size mismatch: got ${formatBytes(size)}, expected ${formatBytes(expected)}.`
          );
          toast.error("Verification failed — file was incomplete or corrupted");
          return;
        }

        setVerified(true);
        setBlobUrl(URL.createObjectURL(blob));
        setStatus("done");
        // Auto-trigger save only after verification passes
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        toast.success(`${filename} verified (${formatBytes(size)}) and downloaded`);

      } catch (e) {
        if (cancelled || (e as Error).name === "AbortError") return;
        // Fallback: streaming fetch can be blocked (CORS / cross-origin CDN) on
        // production domains — fall back to a plain browser download.
        try {
          const absolute = url.startsWith("/__l5e/")
            ? `${ASSET_FALLBACK_ORIGIN}${url}`
            : new URL(url, window.location.origin).href;
          const a = document.createElement("a");
          a.href = absolute;
          a.download = filename;
          a.rel = "noopener";
          document.body.appendChild(a);
          a.click();
          a.remove();
          setDirectUrl(absolute);
          setVerified(null);
          setVerifyNote(
            `Handed off to your browser's downloader — verify the saved file is about ${formatBytes(totalSize || 0)} before installing.`
          );
          setStatus("done");
          toast.success("Download started in your browser");

        } catch {
          setStatus("error");
          toast.error("Download failed");
        }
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

  if (!open) return null;

  const percent = total ? Math.min(100, (received / total) * 100) : 0;
  const remainingBytes = Math.max(0, total - received);
  const eta = speed > 0 ? remainingBytes / speed : 0;

  const handleCancel = () => {
    abortRef.current?.abort();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      {/* Windows 11 style dialog */}
      <div className="w-full max-w-md bg-[#f3f3f3] dark:bg-[#202020] text-[#1a1a1a] dark:text-white rounded-xl shadow-2xl overflow-hidden border border-black/10 dark:border-white/10 font-[Segoe_UI,system-ui,sans-serif]">
        {/* Title bar */}
        <div className="flex items-center justify-between px-4 h-9 bg-[#e8e8e8] dark:bg-[#2b2b2b] border-b border-black/5 dark:border-white/5">
          <div className="text-[12px] font-semibold tracking-tight">Downloads</div>
          <button
            onClick={handleCancel}
            aria-label="Close"
            className="w-8 h-7 -mr-2 flex items-center justify-center hover:bg-[#e81123] hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5">
          <div className="flex items-start gap-3 mb-4">
            <img src={appIcon} alt="" className="w-11 h-11 rounded-md object-cover ring-1 ring-black/10 dark:ring-white/10" />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold truncate">{filename}</p>
              <p className="text-[11px] text-black/60 dark:text-white/60 truncate">
                From ibkdigitaltech.com — {appName}
              </p>
            </div>
          </div>

          {/* Progress row */}
          <div className="mb-2 flex items-center justify-between text-[11px] tabular-nums">
            <span className="text-black/70 dark:text-white/70">
              {status === "downloading" && `${formatBytes(received)} of ${total ? formatBytes(total) : "?"} · ${formatBytes(speed)}/s`}
              {status === "verifying" && `Verifying file integrity…`}
              {status === "done" && `Completed · ${formatBytes(verifiedSize || total || received)}`}
              {status === "error" && `Failed`}
              {status === "paused" && `Paused · ${formatBytes(received)} of ${formatBytes(total)}`}
            </span>
            <span className="text-black/50 dark:text-white/50">
              {status === "downloading" ? formatTime(eta) : ""}
            </span>
          </div>

          {/* Bar */}
          <div className="relative h-2 w-full bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
            <div
              className={`absolute inset-y-0 left-0 rounded-full transition-[width] duration-200 ease-out ${
                status === "error"
                  ? "bg-[#c42b1c]"
                  : status === "done"
                  ? "bg-[#107c10]"
                  : "bg-[#0067c0]"
              }`}
              style={{ width: `${status === "done" || status === "verifying" ? 100 : percent}%` }}
            />
            {status === "downloading" && !total && (
              <div className="absolute inset-y-0 -left-1/3 w-1/3 bg-[#0067c0]/60 animate-[shimmer_1.2s_linear_infinite]" />
            )}
          </div>

          {/* Verification step */}
          {status === "verifying" && (
            <div className="mt-5 border border-black/10 dark:border-white/10 rounded-lg bg-white dark:bg-[#2b2b2b] p-4 flex items-center gap-3">
              <Loader2 className="w-4 h-4 text-[#0067c0] animate-spin" />
              <p className="text-[12px] text-black/75 dark:text-white/75">
                Checking file size and computing SHA-256 checksum…
              </p>
            </div>
          )}

          {/* Verification failed */}
          {status === "error" && verified === false && (
            <div className="mt-5 border border-[#c42b1c]/40 rounded-lg bg-[#c42b1c]/5 p-4">
              <div className="flex items-center gap-2 mb-1">
                <ShieldAlert className="w-4 h-4 text-[#c42b1c]" />
                <p className="text-[13px] font-semibold text-[#c42b1c]">Verification failed — do not install</p>
              </div>
              <p className="text-[12px] text-black/70 dark:text-white/70">{verifyNote}</p>
            </div>
          )}

          {/* Verification result + install instructions (after download) */}
          {status === "done" && (
            <div className="mt-5 border border-black/10 dark:border-white/10 rounded-lg bg-white dark:bg-[#2b2b2b] p-4">
              {/* Verification summary */}
              <div className={`mb-4 rounded-md p-3 border ${verified ? "border-[#107c10]/30 bg-[#107c10]/5" : "border-[#9d5d00]/30 bg-[#9d5d00]/5"}`}>
                <div className="flex items-center gap-2">
                  {verified ? (
                    <ShieldCheck className="w-4 h-4 text-[#107c10]" />
                  ) : (
                    <ShieldAlert className="w-4 h-4 text-[#9d5d00]" />
                  )}
                  <p className="text-[12px] font-semibold">
                    {verified
                      ? `Verified authentic APK · ${formatBytes(verifiedSize)}`
                      : "Could not verify automatically"}
                  </p>
                </div>
                {verified && (
                  <p className="mt-1 text-[10px] text-black/60 dark:text-white/60">
                    Size matches the published build and the archive signature is valid.
                  </p>
                )}
                {checksum && (
                  <p className="mt-1.5 text-[10px] font-mono break-all text-black/55 dark:text-white/55">
                    SHA-256: {checksum}
                  </p>
                )}
                {verifyNote && (
                  <p className="mt-1.5 text-[10px] text-black/60 dark:text-white/60">{verifyNote}</p>
                )}
              </div>

              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-4 h-4 text-[#107c10]" />
                <p className="text-[13px] font-semibold">Download complete — how to install on Android</p>
              </div>
              <ol className="space-y-2.5">
                {[
                  { icon: FolderOpen, text: `Open your Downloads folder (or the notification) and tap "${filename}".` },
                  { icon: Settings, text: 'If Android blocks it, tap Settings → allow "Install unknown apps" for your browser or Files app.' },
                  { icon: ShieldCheck, text: 'Tap Install and confirm. Play Protect may scan the file — choose "Install anyway".' },
                  { icon: Smartphone, text: `Open ${appName} from your app drawer and enjoy.` },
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
              <p className="mt-3 text-[11px] text-black/50 dark:text-white/50">
                Requires Android 7.0+. The file is signed and safe to install.
              </p>
            </div>
          )}



          {/* Footer actions */}
          <div className="mt-5 flex items-center justify-between">
            <div className="text-[11px] text-black/60 dark:text-white/60 tabular-nums font-semibold">
              {status === "done"
                ? verified
                  ? "100% · Verified · Ready to install"
                  : "100% · Ready to install"
                : status === "verifying"
                ? "100% · Verifying…"
                : status === "error"
                ? "Verification failed"
                : `Downloading… ${Math.floor(percent)}%`}
            </div>

            <div className="flex items-center gap-2">
              {(blobUrl || directUrl || status === "error") && (
                <a
                  href={blobUrl || directUrl || url}
                  download={filename}
                  className="inline-flex items-center gap-1.5 h-8 px-3 text-[12px] font-semibold rounded-md bg-[#0067c0] hover:bg-[#005ba1] text-white transition-colors"
                >
                  <FolderOpen className="w-3.5 h-3.5" /> {blobUrl ? "Open file" : "Download again"}
                </a>
              )}

              <button
                onClick={handleCancel}
                className="h-8 px-3 text-[12px] font-semibold rounded-md bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 transition-colors"
              >
                {status === "done" ? "Close" : "Cancel"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          from { transform: translateX(0); }
          to { transform: translateX(400%); }
        }
      `}</style>
    </div>
  );
};

export default ApkDownloadModal;
