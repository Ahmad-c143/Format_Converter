import React, { useState } from "react";

function ImageToJPG() {
  const [convertedImages, setConvertedImages] = useState([]);

  const handleFiles = async (e) => {
    const files = Array.from(e.target.files);

    const results = await Promise.all(
      files.map((file) => convertToJPG(file))
    );

    setConvertedImages(results);
  };

  const convertToJPG = (file) => {
    return new Promise((resolve) => {
      const img = new Image();
      const reader = new FileReader();

      reader.onload = (event) => {
        img.src = event.target.result;
      };

      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        canvas.width = img.width;
        canvas.height = img.height;

        // white background for transparent images
        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.drawImage(img, 0, 0);

        canvas.toBlob(
          (blob) => {
            const url = URL.createObjectURL(blob);

            resolve({
              name: file.name.split(".")[0] + ".jpg",
              url,
            });
          },
          "image/jpeg",
          1
        );
      };

      reader.readAsDataURL(file);
    });
  };

  const downloadAll = async () => {
    convertedImages.forEach((img, index) => {
      setTimeout(() => {
        const a = document.createElement("a");
        a.href = img.url;
        a.download = img.name;
        a.click();
      }, index * 300);
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-3xl">
        <h1 className="text-3xl font-bold text-center mb-6">
          Image to JPG Converter
        </h1>

        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleFiles}
          className="mb-6 w-full border p-3 rounded-xl"
        />

        {convertedImages.length > 0 && (
          <button
            onClick={downloadAll}
            className="bg-black text-white px-5 py-3 rounded-xl mb-6 hover:opacity-80"
          >
            Download All
          </button>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {convertedImages.map((img, index) => (
            <div
              key={index}
              className="bg-gray-50 border rounded-2xl p-4 flex flex-col items-center"
            >
              <img
                src={img.url}
                alt=""
                className="w-full h-52 object-contain mb-4"
              />

              <p className="mb-3 text-sm break-all">{img.name}</p>

              <a
                href={img.url}
                download={img.name}
                className="bg-purple-600 text-white px-4 py-2 rounded-xl hover:bg-purple-700"
              >
                Download JPG
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ImageToJPG;