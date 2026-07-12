import { ImageResponse } from "next/og";

export const runtime = "edge"; // Дозволяє генерувати іконку миттєво на Edge-серверах

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#fbbf24", // Фірмовий колір amber-400
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "8px",
          position: "relative",
        }}
      >
        {/* Дах будиночка — малюємо за допомогою ліній */}
        <div
          style={{
            position: "absolute",
            top: 2,
            left: "50%",
            transform: "translateX(-50%)",
            width: "12px",
            height: "2px",
            background: "white",
            borderRadius: "1px",
          }}
        />
        
        {/* Буква M з товстими лініями, яка ніколи не зникне */}
        <span
          style={{
            color: "white",
            fontSize: "20px",
            fontWeight: 900,
            fontFamily: "system-ui, -apple-system, sans-serif",
            marginTop: "2px",
          }}
        >
          M
        </span>
      </div>
    ),
    {
      ...size,
    }
  );
}

