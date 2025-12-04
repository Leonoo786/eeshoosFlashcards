"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { UploadCloud } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

type DocumentUploadProps = {
  onDocumentLoad: (data: { dataUri: string; questionCount: number }) => void;
};

export function DocumentUpload({ onDocumentLoad }: DocumentUploadProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [questionCount, setQuestionCount] = useState("10");
  const [file, setFile] = useState<File | null>(null);

  const { toast } = useToast();

  const handleProcessFile = () => {
    if (!file) {
      toast({
        variant: "destructive",
        title: "No file selected.",
        description: "Please upload a document to continue.",
      });
      return;
    }
    setIsProcessing(true);

    const readerDataUri = new FileReader();
    readerDataUri.onload = (e) => {
      const dataUri = e.target?.result as string;
      onDocumentLoad({ dataUri, questionCount: parseInt(questionCount, 10) });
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
  }

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        setFile(acceptedFiles[0]);
      }
    },
    []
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
          Drop a file and select your quiz length to get started.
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
            {file ? (
              <p className="font-semibold text-primary">{file.name}</p>
            ) : isDragActive ? (
              <p className="font-semibold">Drop the file here...</p>
            ) : (
              <p>Drag & drop a file here, or click to select</p>
            )}
            <p className="text-xs">PDF, text, and image files are supported.</p>
          </div>
        </div>
        
        <div className="mt-6 flex flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            <Label htmlFor="question-count">Number of quiz questions:</Label>
            <Select value={questionCount} onValueChange={setQuestionCount}>
              <SelectTrigger id="question-count" className="w-[80px]">
                <SelectValue placeholder="Number of questions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5</SelectItem>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="15">15</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button 
            onClick={handleProcessFile} 
            disabled={isProcessing || !file}
            size="lg"
          >
            {isProcessing ? "Processing..." : "Generate Study Materials"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
