'use client';

import { Button } from '@/components/ui/button';
import { AlertTriangle, X } from 'lucide-react';
import { useEffect } from 'react';

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  itemName?: string;
  itemCount?: number;
}

export function DeleteConfirmationModal({
  isOpen,
  onConfirm,
  onCancel,
  itemName,
  itemCount,
}: DeleteConfirmationModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm transition-opacity duration-200"
        onClick={onCancel}
      />

      {/* Modal */}
      <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md">
        <div className="bg-card rounded-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {/* Header with gradient */}
          <div className="bg-destructive px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-destructive-foreground/20">
                <AlertTriangle className="h-5 w-5 text-destructive-foreground" />
              </div>
              <h2 className="text-lg font-semibold text-destructive-foreground">Confirm Delete</h2>
            </div>
            <button
              onClick={onCancel}
              className="text-destructive-foreground/80 hover:text-destructive-foreground transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Content */}
          <div className="px-6 py-5 space-y-4">
            <div>
              <p className="text-foreground font-medium">
                {itemCount
                  ? `Delete ${itemCount} item${itemCount !== 1 ? 's' : ''}?`
                  : `Delete "${itemName}"?`}
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                This action is permanent and cannot be undone.
              </p>
            </div>

            {/* Visual separator */}
            <div className="h-px bg-border" />
          </div>

          {/* Action Buttons */}
          <div className="bg-muted px-6 py-4 flex gap-3">
            <Button
              variant="outline"
              onClick={onCancel}
              className="flex-1"
            >
              Keep
            </Button>
            <Button
              variant="destructive"
              onClick={onConfirm}
              className="flex-1"
            >
              Delete
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
