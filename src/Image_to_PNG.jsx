import React, { useState } from "react";

export default function ImageToPNGConverter() {
  const [convertedImages, setConvertedImages] = useState([]);

  const handleFiles = async (e) => {
    const files = Array.from(e.target.files);

    const results = await Promise.all(
      files.map(async (file) => {
        return new Promise((resolve) => {
          const reader = new FileReader();

          reader.onload = () => {
            const img = new Image();

            img.onload = () => {
              const canvas = document.createElement("canvas");
              canvas.width = img.width;
              canvas.height = img.height;

              const ctx = canvas.getContext("2d");
              ctx.drawImage(img, 0, 0);

              canvas.toBlob(
                (blob) => {
                  const pngUrl = URL.createObjectURL(blob);

                  resolve({
                    name: file.name.replace(/\.[^/.]+$/, "") + ".png",
                    url: pngUrl,
                  });
                },
                "image/png",
                1
              );
            };

            img.src = reader.result;
          };

          reader.readAsDataURL(file);
        });
      })
    );

    setConvertedImages(results);
  };

  // Download single image
  const downloadImage = (img) => {
    const a = document.createElement("a");
    a.href = img.url;
    a.download = img.name;
    a.click();
  };

  // Download all images
  const downloadAll = () => {
    convertedImages.forEach((img, index) => {
      setTimeout(() => {
        downloadImage(img);
      }, index * 300);
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#111827",
        color: "white",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Image to PNG Converter
      </h1>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleFiles}
          style={{
            padding: "10px",
            background: "#1f2937",
            borderRadius: "8px",
            color: "white",
          }}
        />
      </div>

      {convertedImages.length > 0 && (
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <button
            onClick={downloadAll}
            style={{
              background: "#16a34a",
              color: "white",
              border: "none",
              padding: "12px 20px",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Download All
          </button>
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {convertedImages.map((img, index) => (
          <div
            key={index}
            style={{
              background: "#1f2937",
              padding: "15px",
              borderRadius: "15px",
              textAlign: "center",
            }}
          >
            <img
              src={img.url}
              alt=""
              style={{
                width: "100%",
                height: "200px",
                objectFit: "contain",
                marginBottom: "10px",
                borderRadius: "10px",
                background: "#000",
              }}
            />

            <p
              style={{
                wordBreak: "break-word",
                fontSize: "14px",
                marginBottom: "10px",
              }}
            >
              {img.name}
            </p>

            <button
              onClick={() => downloadImage(img)}
              style={{
                background: "#2563eb",
                color: "white",
                border: "none",
                padding: "10px 15px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Download PNG
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}