import React, { useState } from "react";
import * as pdfjsLib from "pdfjs-dist";

// safer worker (CDN)
pdfjsLib.GlobalWorkerOptions.workerSrc =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.js";

function PdfToJpg() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const convertPdfToJpg = async (file) => {
    console.log("📄 File selected:", file);

    setLoading(true);
    setImages([]);

    try {
      const reader = new FileReader();

      reader.onload = async () => {
        console.log("📥 FileReader loaded");

        const typedArray = new Uint8Array(reader.result);

        console.log("⚙️ Loading PDF...");

        const pdf = await pdfjsLib.getDocument({ data: typedArray }).promise;

        console.log("📑 Pages:", pdf.numPages);

        const pages = [];

        for (let i = 1; i <= pdf.numPages; i++) {
          console.log(`🖼️ Rendering page ${i}`);

          const page = await pdf.getPage(i);
          const viewport = page.getViewport({ scale: 2 });

          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");

          canvas.width = viewport.width;
          canvas.height = viewport.height;

          await page.render({
            canvasContext: ctx,
            viewport,
          }).promise;

          const url = canvas.toDataURL("image/jpeg", 0.9);

          pages.push({
            name: `${file.name}-page-${i}.jpg`,
            url,
          });
        }

        console.log("✅ Conversion done");

        setImages(pages);
        setLoading(false);
      };

      reader.onerror = (err) => {
        console.error("❌ FileReader error:", err);
        setLoading(false);
      };

      reader.readAsArrayBuffer(file);
    } catch (err) {
      console.error("❌ PDF error:", err);
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const file = e.target.files[0];

    if (!file) {
      console.log("❌ No file selected");
      return;
    }

    if (file.type !== "application/pdf") {
      alert("Only PDF allowed!");
      return;
    }

    convertPdfToJpg(file);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>PDF → JPG Converter</h2>

      <input type="file" accept="application/pdf" onChange={handleChange} />

      {loading && <p>⏳ Converting PDF...</p>}

      <div style={{ marginTop: 20 }}>
        {images.map((img, i) => (
          <div key={i}>
            <img src={img.url} width={150} />
            <p>{img.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PdfToJpg;