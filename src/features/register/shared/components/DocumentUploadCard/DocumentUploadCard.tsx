import React, { useRef, useState } from 'react';
import { FileUp, CloudUpload, Eye, Trash2, FileCheck2 } from 'lucide-react';

export interface DocumentUploadCardProps {
    /** Main title (e.g., "PAN Card" or "Building / Plot Photos") */
    label: string;
    /** Subtitle or helper text (e.g., "Upload PAN Card" or "PNG, JPG or PDF up to 10MB") */
    subLabel?: string;
    /** Call-to-action text for the wide variant (e.g., "Click to browse or drag & drop site photos") */
    actionText?: string;
    /** Switches between the compact rectangle card box and the full-width dropzone banner */
    variant?: 'card' | 'dropzone';
    /** Shows a red asterisk (*) when true, or "(Optional)" when false (on dropzone) */
    mandatory?: boolean;
    accept?: string;
    file?: File | null;
    previewUrl?: string | null;
    error?: string;
    onUpload: (file: File) => void;
    onRemove: () => void;
}

const DocumentUploadCard = ({
    label,
    subLabel,
    actionText = 'Click to browse or drag & drop files',
    variant = 'card',
    mandatory = false,
    accept,
    file,
    previewUrl,
    error,
    onUpload,
    onRemove,
}: DocumentUploadCardProps) => {
    const inputRef = useRef<HTMLInputElement | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.files?.[0];
        if (selected) {
            onUpload(selected);
        }
        e.target.value = '';
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
        const dropped = e.dataTransfer.files?.[0];
        if (dropped) {
            onUpload(dropped);
        }
    };

    const triggerBrowse = () => {
        if (!file) {
            inputRef.current?.click();
        }
    };

    return (
        <div className="w-full min-w-0">
            {/* Top External Label (Used in the wide 'dropzone' layout) */}
            {variant === 'dropzone' && (
                <div className="mb-2.5 flex items-center gap-1.5 text-sm font-semibold text-[#374151]">
                    <span>{label}</span>
                    {mandatory ? (
                        <span className="text-red-500">*</span>
                    ) : (
                        <span className="font-normal text-[#9CA3AF]">(Optional)</span>
                    )}
                </div>
            )}

            {/* Hidden File Input */}
            <input
                ref={inputRef}
                type="file"
                accept={accept}
                className="hidden"
                onChange={handleFileChange}
            />

            {/* Main Upload Container */}
            <div
                onClick={triggerBrowse}
                onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`
          relative w-full overflow-hidden rounded-2xl bg-white transition-all duration-200
          ${!file ? 'cursor-pointer hover:bg-[#F8FAFC]' : ''}
          ${variant === 'card'
                        ? 'flex min-h-[145px] flex-col items-center justify-center border-2 border-dashed px-4 py-4 text-center'
                        : 'flex min-h-[110px] flex-col items-center justify-center border-2 border-solid px-6 py-5 text-center'
                    }
          ${error
                        ? 'border-red-400 bg-red-50/20'
                        : isDragging
                            ? 'border-[#0284C7] bg-[#F0F9FF]'
                            : variant === 'card'
                                ? 'border-[#7DD3FC] hover:border-[#0284C7]'
                                : 'border-[#BAE6FD] hover:border-[#38BDF8]'
                    }
        `}
            >
                {!file ? (
                    /* ================= EMPTY STATE ================= */
                    variant === 'card' ? (
                        <>
                            <div className="mb-2.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E0F2FE] text-[#0369A1]">
                                <FileUp size={20} strokeWidth={2} />
                            </div>

                            <p className="w-full truncate text-[15px] font-semibold text-[#1E293B]">
                                {label}
                                {mandatory && <span className="ml-1 text-red-500">*</span>}
                            </p>

                            <p className="mt-0.5 w-full truncate text-sm text-[#64748B]">
                                {subLabel || `Upload ${label}`}
                            </p>
                        </>
                    ) : (
                        <>
                            <div className="flex items-center justify-center gap-2 text-[#0284C7]">
                                <CloudUpload size={22} strokeWidth={2} />
                                <span className="text-[15px] font-semibold">{actionText}</span>
                            </div>

                            {subLabel && (
                                <p className="mt-1.5 text-xs text-[#475569]">{subLabel}</p>
                            )}
                        </>
                    )
                ) : variant === 'card' ? (
                    /* ================= CARD UPLOADED STATE ================= */
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="flex w-full min-w-0 flex-col items-center justify-center text-center"
                    >
                        <div className="mb-1.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E0F2FE] text-[#0369A1]">
                            <FileCheck2 size={18} strokeWidth={2} />
                        </div>

                        <p className="w-full truncate text-xs font-medium text-[#64748B]">
                            {label}
                            {mandatory && <span className="ml-0.5 text-red-500">*</span>}
                        </p>

                        <p
                            title={file.name}
                            className="mt-0.5 w-full truncate px-2 text-sm font-semibold text-[#1E293B]"
                        >
                            {file.name}
                        </p>

                        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
                            {previewUrl && (
                                <button
                                    type="button"
                                    onClick={() => window.open(previewUrl, '_blank')}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#BAE6FD] bg-[#F0F9FF] px-3 py-1 text-xs font-semibold text-[#0369A1] transition hover:bg-[#E0F2FE]"
                                >
                                    <Eye size={13} />
                                    Preview
                                </button>
                            )}

                            <button
                                type="button"
                                onClick={onRemove}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                            >
                                <Trash2 size={13} />
                                Remove
                            </button>
                        </div>
                    </div>
                ) : (
                    /* ================= DROPZONE UPLOADED STATE ================= */
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="flex w-full min-w-0 flex-col items-center justify-between gap-3 sm:flex-row"
                    >
                        <div className="flex min-w-0 flex-1 items-center gap-3 text-left">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E0F2FE] text-[#0369A1]">
                                <FileCheck2 size={20} />
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-xs font-medium text-[#64748B]">Uploaded file</p>
                                <p
                                    title={file.name}
                                    className="truncate text-sm font-semibold text-[#1E293B]"
                                >
                                    {file.name}
                                </p>
                            </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                            {previewUrl && (
                                <button
                                    type="button"
                                    onClick={() => window.open(previewUrl, '_blank')}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#BAE6FD] bg-[#F0F9FF] px-3 py-1.5 text-xs font-semibold text-[#0369A1] transition hover:bg-[#E0F2FE]"
                                >
                                    <Eye size={14} />
                                    Preview
                                </button>
                            )}

                            <button
                                type="button"
                                onClick={onRemove}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                            >
                                <Trash2 size={14} />
                                Remove
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Validation Error Message */}
            {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
        </div>
    );
};

export default DocumentUploadCard;