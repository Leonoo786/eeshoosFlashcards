'use client';

import { Loader2, AlertTriangle, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function DocumentPage() {

    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 text-center">
        <AlertTriangle className="h-12 w-12 text-destructive" />
        <h1 className="text-2xl font-semibold">
          Document Not Found
        </h1>
        <p className="text-muted-foreground max-w-md">
          Please sign in to view your saved study materials.
        </p>
         <Button asChild variant="outline">
          <Link href="/history">
            <ArrowLeft className="mr-2 h-4 w-4" /> Go Back to History
          </Link>
        </Button>
      </div>
    );
}
