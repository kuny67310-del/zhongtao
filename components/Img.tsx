import type { CSSProperties } from "react";

// 统一图片组件：静态导出下不依赖 next/image 优化，
// 统一提供懒加载、替代文本、固定宽高比（防布局抖动 CLS）与无障碍支持。
export default function Img({
  src,
  alt,
  width,
  height,
  ratio,
  className = "",
  priority = false,
  sizes,
  loading,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  /** 宽高比，如 "16/9"，用于预留布局空间避免 CLS */
  ratio?: string;
  className?: string;
  /** 首屏关键图设为 true，使用 eager 加载 */
  priority?: boolean;
  sizes?: string;
  loading?: "lazy" | "eager";
}) {
  const style: CSSProperties = {};
  if (ratio) {
    style.aspectRatio = ratio;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading ?? (priority ? "eager" : "lazy")}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : undefined}
      sizes={sizes}
      style={style}
      className={`w-full object-cover ${className}`}
    />
  );
}
