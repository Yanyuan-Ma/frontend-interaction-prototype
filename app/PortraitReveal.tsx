"use client";

import { useEffect, useRef } from "react";

const BASE_IMAGE = "/george-russell-helmet.png";
const REVEAL_IMAGE = "/george-russell-portrait.png";

export function PortraitReveal() {
  const stageRef = useRef<HTMLElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const revealLayer = revealRef.current;
    const canvas = canvasRef.current;

    if (!stage || !revealLayer || !canvas) return;

    const coarsePointer = window.matchMedia(
      "(hover: none), (pointer: coarse), (max-width: 920px)",
    );
    if (coarsePointer.matches) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let radius = 0;
    let frame = 0;
    let active = false;
    let hasPosition = false;
    let lastFrameTime = 0;

    const resizeCanvas = () => {
      const rect = stage.getBoundingClientRect();
      const renderScale = 0.6;

      canvas.width = Math.max(1, Math.round(rect.width * renderScale));
      canvas.height = Math.max(1, Math.round(rect.height * renderScale));
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      context.setTransform(renderScale, 0, 0, renderScale, 0, 0);

      radius = Math.max(120, Math.min(rect.width, rect.height) * 0.34);

      if (!hasPosition) {
        target.x = current.x = rect.width / 2;
        target.y = current.y = rect.height / 2;
      }
    };

    const drawMask = (timestamp: number) => {
      const rect = stage.getBoundingClientRect();
      const smoothing = 0.13;

      current.x += (target.x - current.x) * smoothing;
      current.y += (target.y - current.y) * smoothing;

      if (timestamp - lastFrameTime >= 28) {
        context.clearRect(0, 0, rect.width, rect.height);

        const gradient = context.createRadialGradient(
          current.x,
          current.y,
          0,
          current.x,
          current.y,
          radius,
        );
        gradient.addColorStop(0, "rgba(0, 0, 0, 1)");
        gradient.addColorStop(0.42, "rgba(0, 0, 0, 1)");
        gradient.addColorStop(0.68, "rgba(0, 0, 0, 0.72)");
        gradient.addColorStop(0.86, "rgba(0, 0, 0, 0.26)");
        gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

        context.fillStyle = gradient;
        context.fillRect(0, 0, rect.width, rect.height);

        const maskUrl = `url("${canvas.toDataURL("image/png")}")`;
        revealLayer.style.maskImage = maskUrl;
        revealLayer.style.webkitMaskImage = maskUrl;
        lastFrameTime = timestamp;
      }

      const stillFollowing =
        Math.abs(target.x - current.x) > 0.2 ||
        Math.abs(target.y - current.y) > 0.2;

      if (active || stillFollowing) {
        frame = window.requestAnimationFrame(drawMask);
      } else {
        frame = 0;
      }
    };

    const ensureAnimation = () => {
      if (!frame) frame = window.requestAnimationFrame(drawMask);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const rect = stage.getBoundingClientRect();
      target.x = Math.min(rect.width, Math.max(0, event.clientX - rect.left));
      target.y = Math.min(rect.height, Math.max(0, event.clientY - rect.top));

      if (!hasPosition) {
        current.x = target.x;
        current.y = target.y;
        hasPosition = true;
      }

      active = true;
      revealLayer.dataset.visible = "true";
      ensureAnimation();
    };

    const handlePointerLeave = () => {
      active = false;
      revealLayer.dataset.visible = "false";
      ensureAnimation();
    };

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(stage);
    resizeCanvas();

    stage.addEventListener("pointermove", handlePointerMove, { passive: true });
    stage.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      resizeObserver.disconnect();
      stage.removeEventListener("pointermove", handlePointerMove);
      stage.removeEventListener("pointerleave", handlePointerLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <figure
      className="portrait-stage"
      ref={stageRef}
      aria-label="Move the pointer across the portrait to reveal the alternate image"
    >
      <div className="portrait-glow" aria-hidden="true" />
      <img
        className="portrait-base"
        src={BASE_IMAGE}
        alt="George Russell in a black racing suit and metallic blue helmet, facing forward"
      />
      <div
        className="portrait-reveal-layer"
        ref={revealRef}
        data-visible="false"
        aria-hidden="true"
      />
      <canvas
        className="portrait-mask-canvas"
        ref={canvasRef}
        aria-hidden="true"
      />
      <figcaption>
        <span>01 / Portrait</span>
        <span>Move to reveal</span>
      </figcaption>
    </figure>
  );
}
