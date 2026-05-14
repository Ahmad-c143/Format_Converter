import React, { useState } from "react";
import { jsPDF } from "jspdf";

function ImageToPDFConverter() {
  const [files, setFiles] = useState([]);
  const [pdfs, setPdfs] = useState([]);
  const [isConverting, setIsConverting] = useState(false);

  // Select images
  const handleFiles = (e) => {
    const selectedFiles = Array.from(e.target.files);
    if (selectedFiles.length === 0) return;
    setFiles(selectedFiles);
    setPdfs([]);
  };

  // Convert images to PDF
  const convertToPDF = async () => {
    if (files.length === 0) return;
    
    setIsConverting(true);
    const converted = [];

    for (let file of files) {
      const reader = new FileReader();

      const pdfData = await new Promise((resolve) => {
        reader.onload = () => {
          const imgData = reader.result;
          const pdf = new jsPDF();
          const img = new Image();

          img.onload = () => {
            const pageWidth = pdf.internal.pageSize.getWidth();
            const pageHeight = pdf.internal.pageSize.getHeight();

            const ratio = Math.min(
              pageWidth / img.width,
              pageHeight / img.height
            );

            const width = img.width * ratio;
            const height = img.height * ratio;

            const x = (pageWidth - width) / 2;
            const y = (pageHeight - height) / 2;

            pdf.addImage(imgData, "JPEG", x, y, width, height);

            const blob = pdf.output("blob");

            resolve({
              name: file.name.replace(/\.[^/.]+$/, "") + ".pdf",
              blob,
            });
          };

          img.src = imgData;
        };

        reader.readAsDataURL(file);
      });

      converted.push(pdfData);
    }

    setPdfs(converted);
    setIsConverting(false);
  };

  // Download single PDF
  const downloadPDF = (pdf) => {
    const url = URL.createObjectURL(pdf.blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = pdf.name;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Download all PDFs
  const downloadAll = () => {
    pdfs.forEach((pdf, index) => {
      setTimeout(() => {
        const url = URL.createObjectURL(pdf.blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = pdf.name;
        a.click();
        URL.revokeObjectURL(url);
      }, index * 400);
    });
  };

  const clearAll = () => {
    pdfs.forEach((pdf) => URL.revokeObjectURL(pdf.blob));
    setFiles([]);
    setPdfs([]);
  };

  const removeFile = (indexToRemove) => {
    setFiles(files.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)",
        padding: "40px 24px",
        fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <h1
            style={{
              fontSize: "clamp(28px, 5vw, 42px)",
              fontWeight: "800",
              background: "linear-gradient(135deg, #ef4444, #f97316, #f59e0b)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              marginBottom: "12px",
              letterSpacing: "-0.02em",
            }}
          >
            Image to PDF Converter
          </h1>
          <p
            style={{
              color: "#94a3b8",
              fontSize: "15px",
              maxWidth: "480px",
              margin: "0 auto",
            }}
          >
            Convert images to PDF documents • Each image becomes a separate PDF
          </p>
        </div>

        {/* Upload Area */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <label
            htmlFor="pdf-upload"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              background: "linear-gradient(105deg, #1e293b, #0f172a)",
              border: "1px solid #334155",
              borderRadius: "60px",
              padding: "12px 32px",
              fontSize: "15px",
              fontWeight: "500",
              color: "#e2e8f0",
              cursor: "pointer",
              transition: "all 0.2s ease",
              backdropFilter: "blur(8px)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "linear-gradient(105deg, #334155, #1e293b)";
              e.currentTarget.style.borderColor = "#64748b";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "linear-gradient(105deg, #1e293b, #0f172a)";
              e.currentTarget.style.borderColor = "#334155";
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            Choose Images
          </label>
          <input
            id="pdf-upload"
            type="file"
            accept="image/*"
            multiple
            onChange={handleFiles}
            style={{ display: "none" }}
          />
          <p style={{ fontSize: "12px", color: "#64748b", marginTop: "12px" }}>
            JPG, PNG, WebP, BMP, GIF • Each image → Separate PDF file
          </p>
        </div>

        {/* Selected Files Preview */}
        {files.length > 0 && !pdfs.length && (
          <div
            style={{
              background: "rgba(30, 41, 59, 0.6)",
              borderRadius: "24px",
              padding: "20px",
              marginBottom: "24px",
              border: "1px solid #334155",
            }}
          >
            <h3
              style={{
                fontSize: "16px",
                fontWeight: "600",
                color: "#cbd5e1",
                marginBottom: "16px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                <polyline points="13 2 13 9 20 9" />
              </svg>
              Selected Images ({files.length})
            </h3>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                marginBottom: "20px",
              }}
            >
              {files.map((file, index) => (
                <div
                  key={index}
                  style={{
                    background: "#1e293b",
                    borderRadius: "12px",
                    padding: "8px 16px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    border: "1px solid #334155",
                  }}
                >
                  <span style={{ fontSize: "13px", color: "#94a3b8" }}>
                    📷 {file.name.length > 30 ? file.name.substring(0, 27) + "..." : file.name}
                  </span>
                  <button
                    onClick={() => removeFile(index)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#ef4444",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      padding: "2px",
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={convertToPDF}
              style={{
                background: "linear-gradient(105deg, #dc2626, #ea580c)",
                border: "none",
                padding: "12px 32px",
                borderRadius: "40px",
                fontSize: "14px",
                fontWeight: "600",
                color: "white",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                transition: "transform 0.1s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="12" y1="18" x2="12" y2="12" />
                <line x1="9" y1="15" x2="15" y2="15" />
              </svg>
              Convert to PDF
            </button>
          </div>
        )}

        {/* Converting State */}
        {isConverting && (
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                background: "#1e293b",
                padding: "10px 24px",
                borderRadius: "60px",
                border: "1px solid #334155",
              }}
            >
              <div
                style={{
                  width: "18px",
                  height: "18px",
                  border: "2px solid #f97316",
                  borderTopColor: "transparent",
                  borderRadius: "50%",
                  animation: "spin 0.8s linear infinite",
                }}
              />
              <span style={{ fontSize: "14px", color: "#cbd5e1" }}>Creating PDFs...</span>
              <style>{`
                @keyframes spin {
                  to { transform: rotate(360deg); }
                }
              `}</style>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        {pdfs.length > 0 && !isConverting && (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "16px",
              marginBottom: "40px",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={downloadAll}
              style={{
                background: "linear-gradient(105deg, #dc2626, #f97316)",
                border: "none",
                padding: "10px 28px",
                borderRadius: "40px",
                fontSize: "14px",
                fontWeight: "600",
                color: "white",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                transition: "transform 0.1s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download All PDFs ({pdfs.length})
            </button>
            <button
              onClick={clearAll}
              style={{
                background: "rgba(51, 65, 85, 0.7)",
                backdropFilter: "blur(8px)",
                border: "1px solid #475569",
                padding: "10px 28px",
                borderRadius: "40px",
                fontSize: "14px",
                fontWeight: "500",
                color: "#e2e8f0",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(71, 85, 105, 0.9)";
                e.currentTarget.style.borderColor = "#64748b";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(51, 65, 85, 0.7)";
                e.currentTarget.style.borderColor = "#475569";
              }}
            >
              Clear All
            </button>
          </div>
        )}

        {/* Empty State */}
        {files.length === 0 && pdfs.length === 0 && !isConverting && (
          <div
            style={{
              textAlign: "center",
              padding: "60px 20px",
              background: "rgba(30, 41, 59, 0.4)",
              borderRadius: "32px",
              border: "1px dashed #334155",
            }}
          >
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
            <p style={{ color: "#94a3b8", marginTop: "16px", fontSize: "15px" }}>
              No images selected
            </p>
            <p style={{ color: "#64748b", fontSize: "13px", marginTop: "6px" }}>
              Select images above to convert them to PDF format
            </p>
          </div>
        )}

        {/* PDF Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "24px",
          }}
        >
          {pdfs.map((pdf, index) => (
            <div
              key={index}
              style={{
                background: "linear-gradient(145deg, #1e293b, #0f172a)",
                borderRadius: "24px",
                padding: "16px",
                border: "1px solid #334155",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.borderColor = "#f97316";
                e.currentTarget.style.boxShadow = "0 20px 25px -12px rgba(0,0,0,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "#334155";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* PDF Icon Preview */}
              <div
                style={{
                  background: "linear-gradient(135deg, #dc2626, #ea580c)",
                  borderRadius: "16px",
                  padding: "30px",
                  marginBottom: "14px",
                  textAlign: "center",
                  border: "1px solid #f97316",
                }}
              >
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
              </div>

              {/* File Name */}
              <p
                style={{
                  fontSize: "13px",
                  fontWeight: "500",
                  color: "#cbd5e1",
                  textAlign: "center",
                  marginBottom: "14px",
                  wordBreak: "break-word",
                  background: "rgba(0,0,0,0.3)",
                  padding: "6px 10px",
                  borderRadius: "30px",
                }}
              >
                {pdf.name}
              </p>

              {/* Download Button */}
              <button
                onClick={() => downloadPDF(pdf)}
                style={{
                  width: "100%",
                  background: "linear-gradient(105deg, #dc2626, #f97316)",
                  border: "none",
                  padding: "10px",
                  borderRadius: "40px",
                  fontSize: "13px",
                  fontWeight: "600",
                  color: "white",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "linear-gradient(105deg, #ef4444, #f97316)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "linear-gradient(105deg, #dc2626, #f97316)";
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download PDF
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        {pdfs.length > 0 && (
          <div
            style={{
              textAlign: "center",
              marginTop: "40px",
              paddingTop: "20px",
              borderTop: "1px solid #1e293b",
              fontSize: "12px",
              color: "#64748b",
            }}
          >
            Each image converted to a separate PDF document • High quality output
          </div>
        )}
      </div>
    </div>
  );
}

export default ImageToPDFConverter;