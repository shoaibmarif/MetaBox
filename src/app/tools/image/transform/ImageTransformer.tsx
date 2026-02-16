"use client";
import React, { useState, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import { useImageTransformer } from '@/hooks/useImageTransformer';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { Slider } from '@/components/Slider';
import getCroppedImg from '@/lib/cropUtils';
import clsx from 'clsx';

export function ImageTransformer() {
  const {
    files,
    addFiles,
    removeFile,
    selectedFileId,
    selectFile,
    isProcessing,
    setIsProcessing,
    saveResult,
    clearAll
  } = useImageTransformer();

  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [flip, setFlip] = useState({ horizontal: false, vertical: false });
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);

  const selectedFile = files.find(f => f.id === selectedFileId);

  const onCropComplete = useCallback((croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const rotateLeft = () => setRotation(r => (r - 90));
  const rotateRight = () => setRotation(r => (r + 90));
  const flipH = () => setFlip(f => ({ ...f, horizontal: !f.horizontal }));
  const flipV = () => setFlip(f => ({ ...f, vertical: !f.vertical }));

  const handleDownload = async () => {
    if (!selectedFile || !croppedAreaPixels) return;
    setIsProcessing(true);

    try {
      const croppedBlob = await getCroppedImg(
        selectedFile.thumbnail!,
        croppedAreaPixels,
        rotation,
        flip,
        selectedFile.format
      );

      if (croppedBlob) {
        saveResult(selectedFile.id, croppedBlob);

        // Trigger download
        const url = URL.createObjectURL(croppedBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `transformed-${selectedFile.file.name}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Upload Area */}
      {files.length === 0 ? (
        <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm">
          <DropZone onFilesAdded={addFiles} disabled={isProcessing} accept={{ 'image/*': [] }} />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">

          {/* File List */}
          <div className="lg:col-span-1 flex flex-col gap-4 bg-card border border-card-border rounded-2xl p-4 overflow-y-auto">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-lg">Files</h3>
              <Button variant="secondary" onClick={clearAll}>Clear All</Button>
            </div>
            {files.map(file => (
              <div
                key={file.id}
                onClick={() => selectFile(file.id)}
                className={clsx(
                  "p-3 rounded-xl border cursor-pointer transition-all flex items-center gap-3",
                  selectedFileId === file.id
                    ? "border-primary bg-primary/5"
                    : "border-card-border hover:border-primary/50"
                )}
              >
                <img src={file.thumbnail} alt="" className="w-12 h-12 object-cover rounded-lg bg-card-bg" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium truncate">{file.file.name}</p>
                  <p className="text-xs text-text-muted">{(file.file.size / 1024).toFixed(1)} KB</p>
                </div>
              </div>
            ))}
            <div className="mt-4">
              <DropZone onFilesAdded={addFiles} className="h-32" />
            </div>
          </div>

          {/* Editor Area */}
          <div className="lg:col-span-2 flex flex-col bg-card border border-card-border rounded-2xl overflow-hidden">
            {selectedFile ? (
              <>
                <div className="relative flex-1 bg-[#1a1a1a] min-h-[300px]">
                  <Cropper
                    image={selectedFile.thumbnail}
                    crop={crop}
                    zoom={zoom}
                    rotation={rotation}
                    onCropChange={setCrop}
                    onCropComplete={onCropComplete}
                    onZoomChange={setZoom}
                    onRotationChange={setRotation}
                    transform={[
                      `translate(${crop.x}px, ${crop.y}px)`,
                      `rotateZ(${rotation}deg)`,
                      `rotateY(${flip.vertical ? 180 : 0}deg)`,
                      `rotateX(${flip.horizontal ? 180 : 0}deg)`,
                      `scale(${zoom})`,
                    ].join(' ')}
                  />
                  {/* Note: React Easy Crop handles rotation natively, but Flip usually needs CSS transform on the container or manual implementation?
                                Actually React Easy Crop has specific props for this? No, it doesn't have 'flip' prop.
                                But checking docs or types, usually we just rotate.
                                Flip needs to be applied to the image style.
                                `react-easy-crop` doesn't support flip prop natively.
                                We have to use `style` or `transform` prop if available, or wrapper.
                                But `getCroppedImg` supports it because we implemented it.
                                To Preview Flip, we might need to inject CSS into the media style.
                                `react-easy-crop` exposes `mediaProps`?
                                Let's try `mediaProps={{ style: { transform: ... } }}`?
                                Or just rely on our download to handle it, but preview is important.
                                Actually `rotation` is handled by the lib.
                                Flip: `scaleX(-1)` / `scaleY(-1)`.
                            */}
                  <style jsx global>{`
                                .reactEasyCrop_Image {
                                    transform: 
                                        translate3d(-50%, -50%, 0) 
                                        scale(${zoom}) 
                                        rotate(${rotation}deg) 
                                        scaleX(${flip.horizontal ? -1 : 1}) 
                                        scaleY(${flip.vertical ? -1 : 1}) !important;
                                }
                            `}</style>
                </div>

                {/* Controls */}
                <div className="p-4 bg-background border-t border-card-border space-y-6">

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-4 justify-center">
                    <Button variant="secondary" onClick={rotateLeft} className="min-w-[100px]">
                      ↺ -90°
                    </Button>
                    <Button variant="secondary" onClick={rotateRight} className="min-w-[100px]">
                      ↻ +90°
                    </Button>
                    <Button variant="secondary" onClick={flipH} className="min-w-[100px]">
                      ↔ Flip H
                    </Button>
                    <Button variant="secondary" onClick={flipV} className="min-w-[100px]">
                      ↕ Flip V
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Slider
                      label={`Rotation: ${rotation}°`}
                      value={rotation}
                      min={0}
                      max={360}
                      step={1}
                      onChange={setRotation}
                    />
                    <Slider
                      label={`Zoom: ${zoom}x`}
                      value={zoom}
                      min={1}
                      max={3}
                      step={0.1}
                      onChange={setZoom}
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <Button onClick={handleDownload} isLoading={isProcessing} className="w-full md:w-auto">
                      Apply & Download
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center h-full text-text-muted">
                Select an image to rotate or flip
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
