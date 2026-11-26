"use client";

import { useState } from "react";

export default function ImageGallery({ images, title }: { images: string[]; title: string }) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="gallery">
      <div className="gallery-main">
        <img src={images[selected]} alt={title} />
      </div>

      {images.length > 1 && (
        <div className="gallery-thumbs">
          {images.map((image, index) => (
            <button
              type="button"
              key={image}
              className={index === selected ? "active" : ""}
              onClick={() => setSelected(index)}
              aria-label={`Show image ${index + 1}`}
            >
              <img src={image} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
