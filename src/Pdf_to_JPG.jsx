import React, { useState } from "react";
import * as pdfjsLib from "pdfjs-dist";

// ✅ CORRECT way - use the bundled worker from the package
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

function PdfToJpg() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const convertPdfToJpg = async (file) => {
    setLoading(true);
    setImages([]);
    setProgress(0);

    try {
      const arrayBuffer = await file.arrayBuffer();
      
      // Load the PDF document
      const loadingTask = pdfjsLib.getDocument({ 
        data: arrayBuffer,
        useSystemFonts: true,
      });
      
      const pdf = await loadingTask.promise;
      
      const result = [];
      
      // Process pages sequentially
      for (let i = 1; i <= pdf.numPages; i++) {
        setProgress(Math.floor((i / pdf.numPages) * 100));
        
        const page = await pdf.getPage(i);
        
        // Calculate scale for high quality
        const scale = 2.0;
        const viewport = page.getViewport({ scale });
        
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        
        await page.render({
          canvasContext: context,
          viewport: viewport,
        }).promise;
        
        const imageUrl = canvas.toDataURL("image/jpeg", 0.9);
        
        result.push({
          name: `${file.name.replace('.pdf', '')}-page-${i}.jpg`,
          url: imageUrl,
          pageNumber: i
        });
        
        canvas.remove();
      }
      
      setImages(result);
      
    } catch (err) {
      console.error("❌ Conversion error:", err);
      alert(`Error converting PDF: ${err.message}`);
    } finally {
      setLoading(false);
      setProgress(0);
    }
  };

  const handleChange = (e) => {
    const file = e.target.files[0];
    
    if (!file) return;
    
    if (file.type !== "application/pdf") {
      alert("Please select a valid PDF file!");
      return;
    }
    
    if (file.size > 50 * 1024 * 1024) {
      alert("File is too large! Maximum size is 50MB.");
      return;
    }
    
    convertPdfToJpg(file);
  };

  const downloadImage = (img) => {
    const link = document.createElement("a");
    link.href = img.url;
    link.download = img.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadAll = () => {
    images.forEach((img, index) => {
      setTimeout(() => {
        downloadImage(img);
      }, index * 300);
    });
  };

  const clearAll = () => {
    setImages([]);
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
              background: "linear-gradient(135deg, #ec4899, #f43f5e, #fb7185)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              marginBottom: "12px",
              letterSpacing: "-0.02em",
            }}
          >
            PDF to JPG Converter
          </h1>
          <p
            style={{
              color: "#94a3b8",
              fontSize: "15px",
              maxWidth: "480px",
              margin: "0 auto",
            }}
          >
            Convert PDF pages to high-quality JPG images • Each page becomes an image
          </p>
        </div>

        {/* Upload Area */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <label
            htmlFor="pdf-to-jpg"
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
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="12" y1="18" x2="12" y2="12" />
              <line x1="9" y1="15" x2="15" y2="15" />
            </svg>
            Choose PDF File
          </label>
          <input
            id="pdf-to-jpg"
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleChange}
            disabled={loading}
            style={{ display: "none" }}
          />
          <p style={{ fontSize: "12px", color: "#64748b", marginTop: "12px" }}>
            Maximum file size: 50MB • High quality JPG output
          </p>
        </div>

        {/* Loading/Progress */}
        {loading && (
          <div style={{ marginBottom: "32px" }}>
            <div
              style={{
                background: "#1e293b",
                borderRadius: "24px",
                padding: "24px",
                border: "1px solid #334155",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  margin: "0 auto 16px",
                  border: "3px solid #f43f5e",
                  borderTopColor: "transparent",
                  borderRadius: "50%",
                  animation: "spin 0.8s linear infinite",
                }}
              />
              <p style={{ color: "#cbd5e1", marginBottom: "12px", fontSize: "14px" }}>
                ⏳ Converting PDF... {progress}%
              </p>
              <div
                style={{
                  width: "100%",
                  height: "8px",
                  background: "#334155",
                  borderRadius: "10px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${progress}%`,
                    height: "100%",
                    background: "linear-gradient(90deg, #ec4899, #f43f5e)",
                    borderRadius: "10px",
                    transition: "width 0.3s ease",
                  }}
                />
              </div>
              <style>{`
                @keyframes spin {
                  to { transform: rotate(360deg); }
                }
              `}</style>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        {images.length > 0 && !loading && (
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
                background: "linear-gradient(105deg, #db2777, #f43f5e)",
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
              Download All ({images.length} images)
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
        {images.length === 0 && !loading && (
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
              No PDF converted yet
            </p>
            <p style={{ color: "#64748b", fontSize: "13px", marginTop: "6px" }}>
              Select a PDF file above to convert pages to JPG format
            </p>
          </div>
        )}

        {/* Image Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "24px",
          }}
        >
          {images.map((img, index) => (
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
                e.currentTarget.style.borderColor = "#f43f5e";
                e.currentTarget.style.boxShadow = "0 20px 25px -12px rgba(0,0,0,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "#334155";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Image Preview */}
              <div
                style={{
                  background: "#0a0f1a",
                  borderRadius: "16px",
                  padding: "8px",
                  marginBottom: "14px",
                  border: "1px solid #1e293b",
                }}
              >
                <img
                  src={img.url}
                  alt={`Page ${img.pageNumber}`}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "contain",
                    borderRadius: "12px",
                  }}
                />
              </div>

              {/* File Name */}
              <p
                style={{
                  fontSize: "12px",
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
                📄 Page {img.pageNumber}
              </p>

              {/* Download Button */}
              <button
                onClick={() => downloadImage(img)}
                style={{
                  width: "100%",
                  background: "linear-gradient(105deg, #db2777, #f43f5e)",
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
                  e.currentTarget.style.background = "linear-gradient(105deg, #ec4899, #fb7185)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "linear-gradient(105deg, #db2777, #f43f5e)";
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download JPG
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        {images.length > 0 && (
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
            Each PDF page converted to high quality JPG • 2x scaling for sharp output
          </div>
        )}
      </div>
    </div>
  );
}

export default PdfToJpg;