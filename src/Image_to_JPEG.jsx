import React, { useState } from "react";

function ImageToJpegConverter() {
  const [images, setImages] = useState([]);
  const [isConverting, setIsConverting] = useState(false);

  // Convert image to JPEG
  const convertToJpeg = (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        const img = new Image();
        img.src = e.target.result;

        img.onload = () => {
          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");

          canvas.width = img.width;
          canvas.height = img.height;

          // White background for transparent images
          ctx.fillStyle = "#fff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0);

          canvas.toBlob(
            (blob) => {
              const url = URL.createObjectURL(blob);

              resolve({
                name: file.name.replace(/\.[^/.]+$/, "") + ".jpeg",
                url,
              });
            },
            "image/jpeg",
            0.95
          );
        };
      };

      reader.readAsDataURL(file);
    });
  };

  // Handle multiple files
  const handleChange = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setIsConverting(true);

    const converted = await Promise.all(
      files.map((file) => convertToJpeg(file))
    );

    setImages(converted);
    setIsConverting(false);
  };

  // Single download
  const downloadFile = (img) => {
    const a = document.createElement("a");
    a.href = img.url;
    a.download = img.name;
    a.click();
  };

  // Download all
  const downloadAll = () => {
    images.forEach((img, index) => {
      setTimeout(() => {
        downloadFile(img);
      }, index * 300);
    });
  };

  const clearAll = () => {
    images.forEach((img) => URL.revokeObjectURL(img.url));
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
              background: "linear-gradient(135deg, #a78bfa, #8b5cf6, #ec4899)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              marginBottom: "12px",
              letterSpacing: "-0.02em",
            }}
          >
            Image to JPEG Converter
          </h1>
          <p
            style={{
              color: "#94a3b8",
              fontSize: "15px",
              maxWidth: "480px",
              margin: "0 auto",
            }}
          >
            Convert any image to high-quality JPEG • Perfect for photos
          </p>
        </div>

        {/* Upload Area */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <label
            htmlFor="jpeg-upload"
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
            id="jpeg-upload"
            type="file"
            accept="image/*"
            multiple
            onChange={handleChange}
            style={{ display: "none" }}
          />
          <p style={{ fontSize: "12px", color: "#64748b", marginTop: "12px" }}>
            PNG, WebP, BMP, GIF • Converts to high quality JPEG
          </p>
        </div>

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
                  border: "2px solid #8b5cf6",
                  borderTopColor: "transparent",
                  borderRadius: "50%",
                  animation: "spin 0.8s linear infinite",
                }}
              />
              <span style={{ fontSize: "14px", color: "#cbd5e1" }}>Converting to JPEG...</span>
              <style>{`
                @keyframes spin {
                  to { transform: rotate(360deg); }
                }
              `}</style>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        {images.length > 0 && !isConverting && (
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
                background: "linear-gradient(105deg, #7c3aed, #8b5cf6)",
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
              Download All ({images.length})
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
        {images.length === 0 && !isConverting && (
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
              <rect x="2" y="4" width="20" height="16" rx="2" ry="2" />
              <circle cx="8.5" cy="10.5" r="2.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
            <p style={{ color: "#94a3b8", marginTop: "16px", fontSize: "15px" }}>
              No images converted yet
            </p>
            <p style={{ color: "#64748b", fontSize: "13px", marginTop: "6px" }}>
              Select images above to convert them to JPEG format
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
                e.currentTarget.style.borderColor = "#8b5cf6";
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
                  alt=""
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
                {img.name}
              </p>

              {/* Download Button */}
              <button
                onClick={() => downloadFile(img)}
                style={{
                  width: "100%",
                  background: "linear-gradient(105deg, #7c3aed, #8b5cf6)",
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
                  e.currentTarget.style.background = "linear-gradient(105deg, #8b5cf6, #a78bfa)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "linear-gradient(105deg, #7c3aed, #8b5cf6)";
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download JPEG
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
            High quality JPEG conversion • Optimized for photos
          </div>
        )}
      </div>
    </div>
  );
}

export default ImageToJpegConverter;