"use client";
import React, { useState, useCallback } from 'react';
import Cropper, { Area } from 'react-easy-crop';
import { useImageCropper } from '@/hooks/useImageCropper';
import { DropZone } from '@/components/DropZone';
import { Button } from '@/components/Button';
import { FileCard } from '@/components/FileCard';
import { Slider } from '@/components/Slider';

export function ImageCropper() {
  const {
    files,
    addFiles,
    removeFile,
    selectedFileId,
    selectFile,
    applyCrop,
    isProcessing,
    clearAll
  } = useImageCropper();

  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [aspect, setAspect] = useState<number | undefined>(undefined); // undefined = Free

  const onCropComplete = useCallback((croppedArea: Area, croppedAreaPixels: Area) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleSave = async () => {
    if (selectedFileId && croppedAreaPixels) {
      await applyCrop(selectedFileId, croppedAreaPixels, rotation);
      // Reset for next or just show success? 
      // The hook updates the file status to completed.
    }
  };

  const selectedFile = files.find(f => f.id === selectedFileId);

  const aspectRatios = [
    { label: 'Free', value: undefined },
    { label: '1:1', value: 1 },
    { label: '4:5', value: 4 / 5 },
    { label: '16:9', value: 16 / 9 },
    { label: '9:16', value: 9 / 16 },
    { label: '4:3', value: 4 / 3 },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-card rounded-2xl border border-card-border p-6 shadow-sm min-h-[600px] flex flex-col">
        {/* Upload Area if no files */}
        {files.length === 0 ? (
          <div className="flex-1 flex flex-col justify-center">
            <DropZone onFilesAdded={addFiles} disabled={isProcessing} />
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-6 h-full flex-1">

            {/* Left: Editor */}
            <div className="flex-1 flex flex-col gap-4">
              <div className="relative w-full h-[400px] lg:h-[500px] bg-black/5 rounded-xl overflow-hidden border border-card-border/50">
                {selectedFile ? (
                  selectedFile.status === 'completed' ? (
                    <div className="w-full h-full flex items-center justify-center p-4">
                      {/* Show Result */}
                      {selectedFile.result && (
                        <img
                          src={URL.createObjectURL(selectedFile.result as File)}
                          alt="Cropped Result"
                          className="max-h-full max-w-full object-contain shadow-lg"
                        />
                      )}
                    </div>
                  ) : (
                    <Cropper
                      image={selectedFile.thumbnail}
                      crop={crop}
                      zoom={zoom}
                      rotation={rotation}
                      aspect={aspect}
                      onCropChange={setCrop}
                      onCropComplete={onCropComplete}
                      onZoomChange={setZoom}
                      onRotationChange={setRotation}
                      classes={{
                        containerClassName: "bg-transparent",
                        mediaClassName: "",
                        cropAreaClassName: "border-2 border-primary shadow-[0_0_0_9999px_rgba(0,0,0,0.5)]"
                      }}
                    />
                  )
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-text-muted">
                    Select an image to crop
                  </div>
                )}
              </div>

              {/* Controls */}
              {selectedFile && selectedFile.status !== 'completed' && (
                <div className="p-4 bg-background rounded-xl border border-card-border space-y-4 animate-fade-in">
                  <div className="flex flex-wrap gap-2 pb-4 border-b border-card-border/50">
                    {aspectRatios.map(ar => (
                      <button
                        key={ar.label}
                        onClick={() => setAspect(ar.value)}
                        className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-all ${aspect === ar.value
                            ? 'bg-primary text-white border-primary'
                            : 'bg-card text-text-muted border-card-border hover:border-primary/50'
                          }`}
                      >
                        {ar.label}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Slider
                      label="Zoom"
                      value={zoom}
                      min={1}
                      max={3}
                      step={0.1}
                      onChange={setZoom}
                    />
                    <Slider
                      label="Rotate"
                      value={rotation}
                      min={0}
                      max={360}
                      step={1}
                      onChange={setRotation}
                      formatValue={(v) => `${v}°`}
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <Button
                      onClick={handleSave}
                      disabled={isProcessing}
                      variant="primary"
                      className="w-full md:w-auto min-w-[150px]"
                    >
                      {isProcessing ? 'Cropping...' : 'Apply Crop'}
                    </Button>
                  </div>
                </div>
              )}

              {/* Download Action */}
              {selectedFile && selectedFile.status === 'completed' && (
                <div className="p-4 bg-background rounded-xl border border-card-border flex justify-between items-center animate-fade-in">
                  <span className="text-sm font-bold text-success">✓ Crop Applied!</span>
                  <div className="flex gap-3">
                    <Button
                      variant="secondary"
                      onClick={() => {
                        // Re-open for editing?
                        // Ideally we'd need to re-load the thumbnail or original.
                        // For now simplicity: Remove and re-add.
                        // Or just download.
                        if (selectedFile.result) {
                          const url = URL.createObjectURL(selectedFile.result as File);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = `cropped-${selectedFile.file.name}`;
                          a.click();
                          URL.revokeObjectURL(url);
                        }
                      }}
                    >
                      Download
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Right: File List */}
            <div className="w-full lg:w-80 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-foreground">Queue ({files.length})</h3>
                <button
                  onClick={clearAll}
                  className="text-xs text-red-500 hover:text-red-600 font-bold"
                >
                  Clear All
                </button>
              </div>

              <div className="flex flex-col gap-2 overflow-y-auto max-h-[500px] pr-1">
                {files.map(file => (
                  <div
                    key={file.id}
                    onClick={() => selectFile(file.id)}
                    className={`cursor-pointer transition-all transform ${selectedFileId === file.id ? 'scale-[1.02]' : ''}`}
                  >
                    <FileCard
                      file={file}
                      onRemove={removeFile}
                      compact
                      className={selectedFileId === file.id ? 'border-primary ring-1 ring-primary' : ''}
                    />
                  </div>
                ))}
                <div className="mt-2">
                  <DropZone onFilesAdded={addFiles} disabled={isProcessing} compact />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
