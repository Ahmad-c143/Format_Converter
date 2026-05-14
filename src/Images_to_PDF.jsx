import React, { useState } from "react";
import { jsPDF } from "jspdf";

function App() {
  const [files, setFiles] = useState([]);
  const [pdfs, setPdfs] = useState([]);

  // Select images
  const handleFiles = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);
    setPdfs([]);
  };

  // Convert images to PDF
  const convertToPDF = async () => {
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
              name: file.name.split(".")[0] + ".pdf",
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

  // Download all PDFs (NO ZIP)
  const downloadAll = () => {
    pdfs.forEach((pdf, index) => {
      setTimeout(() => {
        const url = URL.createObjectURL(pdf.blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = pdf.name;
        a.click();
        URL.revokeObjectURL(url);
      }, index * 500); // delay to avoid browser blocking
    });
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Image to PDF Converter</h2>

      {/* File input */}
      <input
        type="file"
        multiple
        accept="image/*"
        onChange={handleFiles}
      />

      <br />
      <br />

      {/* Convert button */}
      <button onClick={convertToPDF} disabled={!files.length}>
        Convert to PDF
      </button>

      <br />
      <br />

      {/* PDF list */}
      {pdfs.map((pdf, index) => (
        <div key={index} style={{ marginBottom: "10px" }}>
          <span>{pdf.name}</span>{" "}
          <button onClick={() => downloadPDF(pdf)}>
            Download
          </button>
        </div>
      ))}

      {/* Download all */}
      {pdfs.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <button onClick={downloadAll}>
            Download All
          </button>
        </div>
      )}
    </div>
  );
}

export default App;