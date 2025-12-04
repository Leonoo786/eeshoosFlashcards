"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { UploadCloud } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "./ui/button";

type DocumentUploadProps = {
  onDocumentLoad: (data: { dataUri: string; text: string }) => void;
};

export function DocumentUpload({ onDocumentLoad }: DocumentUploadProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) {
        return;
      }
      setIsProcessing(true);
      const file = acceptedFiles[0];

      const readerDataUri = new FileReader();
      readerDataUri.onload = (e) => {
        const dataUri = e.target?.result as string;

        if (file.type.startsWith('text/')) {
          const readerText = new FileReader();
          readerText.onload = (e_text) => {
            const text = e_text.target?.result as string;
            onDocumentLoad({ dataUri, text });
          };
          readerText.readAsText(file);
        } else {
          // For non-text files, we'll pass an empty string for now.
          // Text extraction from PDF/images will be handled by the AI flow.
          onDocumentLoad({ dataUri, text: '' });
        }
      };

      readerDataUri.onabort = () => {
        setIsProcessing(false);
        toast({
          variant: "destructive",
          title: "File reading was aborted.",
        });
      };
      readerDataUri.onerror = () => {
        setIsProcessing(false);
        toast({
          variant: "destructive",
          title: "File reading has failed.",
        });
      };

      readerDataUri.readAsDataURL(file);
    },
    [onDocumentLoad, toast]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    accept: { 
      'text/plain': ['.txt'],
      'application/pdf': ['.pdf'],
      'image/*': ['.jpeg', '.jpg', '.png', '.gif'],
     },
  });

  return (
    <Card className="w-full max-w-xl text-center">
      <CardHeader>
        <CardTitle className="text-2xl">Upload Your Document</CardTitle>
        <CardDescription>
          Drop a file below to generate flashcards and a quiz.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div
          {...getRootProps()}
          className={`flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
            isDragActive ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
          }`}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <UploadCloud className="w-12 h-12" />
            {isDragActive ? (
              <p className="font-semibold">Drop the file here...</p>
            ) : (
              <p>Drag & drop a file here, or click to select</p>
            )}
            <p className="text-xs">PDF, text, and image files are supported.</p>
          </div>
        </div>
        <Button 
          onClick={() => {
            const input = document.querySelector('input[type="file"]') as HTMLInputElement;
            input?.click();
          }} 
          className="mt-6" 
          disabled={isProcessing}
        >
          {isProcessing ? "Processing..." : "Generate Study Materials"}
        </Button>
      </CardContent>
    </Card>
  );
}
