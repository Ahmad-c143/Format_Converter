import React, { useState } from "react";

function ImageToWebpConverter() {
  const [images, setImages] = useState([]);

  // Convert image to WebP
  const convertToWebp = (file) => {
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

          ctx.drawImage(img, 0, 0);

          canvas.toBlob(
            (blob) => {
              const url = URL.createObjectURL(blob);

              resolve({
                name: file.name.replace(/\.[^/.]+$/, "") + ".webp",
                url,
              });
            },
            "image/webp",
            0.9 // Quality (0-1)
          );
        };
      };

      reader.readAsDataURL(file);
    });
  };

  // Handle multiple files
  const handleChange = async (e) => {
    const files = Array.from(e.target.files);

    const converted = await Promise.all(
      files.map((file) => convertToWebp(file))
    );

    setImages(converted);
  };

  // Single download
  const downloadFile = (img) => {
    const a = document.createElement("a");
    a.href = img.url;
    a.download = img.name;
    a.click();
  };

  // Download all (one-by-one)
  const downloadAll = async () => {
    for (let i = 0; i < images.length; i++) {
      const a = document.createElement("a");
      a.href = images[i].url;
      a.download = images[i].name;
      a.click();

      // small delay to avoid browser blocking
      await new Promise((res) => setTimeout(res, 500));
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Image to WebP Converter</h2>

      <input type="file" accept="image/*" multiple onChange={handleChange} />

      {images.length > 0 && (
        <button onClick={downloadAll} style={{ marginTop: "10px" }}>
          Download All
        </button>
      )}

      <div style={{ marginTop: "20px" }}>
        {images.map((img, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "10px",
            }}
          >
            <img
              src={img.url}
              alt="converted"
              width={80}
              height={80}
              style={{ objectFit: "cover" }}
            />

            <span>{img.name}</span>

            <button onClick={() => downloadFile(img)}>
              Download
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ImageToWebpConverter;