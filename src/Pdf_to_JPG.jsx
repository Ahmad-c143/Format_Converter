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
        useSystemFonts: true, // Better font rendering
      });
      
      const pdf = await loadingTask.promise;
      
      console.log("📄 Total pages:", pdf.numPages);
      
      const result = [];
      
      // Process pages sequentially
      for (let i = 1; i <= pdf.numPages; i++) {
        setProgress(Math.floor((i / pdf.numPages) * 100));
        
        // Get the page
        const page = await pdf.getPage(i);
        
        // Calculate scale - adjust for quality vs file size
        const scale = 2.0;
        const viewport = page.getViewport({ scale });
        
        // Prepare canvas
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        
        // Render page to canvas
        await page.render({
          canvasContext: context,
          viewport: viewport,
        }).promise;
        
        // Convert to JPEG
        const imageUrl = canvas.toDataURL("image/jpeg", 0.9);
        
        result.push({
          name: `${file.name.replace('.pdf', '')}-page-${i}.jpg`,
          url: imageUrl,
          pageNumber: i
        });
        
        // Cleanup
        canvas.remove();
      }
      
      console.log("✅ Conversion complete:", result.length, "images");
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
    
    // Optional: Check file size (limit to 50MB)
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
      }, index * 500);
    });
  };

  return (
    <div style={{ 
      padding: "20px", 
      fontFamily: "Arial, sans-serif",
      maxWidth: "1200px",
      margin: "0 auto"
    }}>
      <h2>PDF to JPG Converter</h2>
      
      <div style={{ marginBottom: "20px" }}>
        <input 
          type="file" 
          accept=".pdf,application/pdf" 
          onChange={handleChange}
          disabled={loading}
        />
      </div>
      
      {loading && (
        <div style={{ marginBottom: "20px" }}>
          <p>⏳ Converting PDF... {progress}%</p>
          <progress value={progress} max="100" style={{ width: "100%" }} />
        </div>
      )}
      
      {images.length > 0 && !loading && (
        <div style={{ marginBottom: "20px" }}>
          <button 
            onClick={downloadAll}
            style={{
              padding: "10px 20px",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "16px"
            }}
          >
            Download All ({images.length} images)
          </button>
        </div>
      )}
      
      <div style={{ 
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "20px",
        marginTop: "20px"
      }}>
        {images.map((img, i) => (
          <div key={i} style={{ 
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "10px",
            textAlign: "center"
          }}>
            <img 
              src={img.url} 
              alt={`Page ${img.pageNumber}`}
              style={{ 
                width: "100%",
                height: "auto",
                borderRadius: "4px",
                marginBottom: "10px"
              }}
            />
            <div style={{ 
              fontSize: "12px", 
              marginBottom: "10px",
              wordBreak: "break-all"
            }}>
              {img.name}
            </div>
            <button 
              onClick={() => downloadImage(img)}
              style={{
                padding: "5px 10px",
                backgroundColor: "#2196F3",
                color: "white",
                border: "none",
                borderRadius: "3px",
                cursor: "pointer"
              }}
            >
              Download
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PdfToJpg;