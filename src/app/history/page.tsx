'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function HistoryPage() {

  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-2xl">Study History</CardTitle>
            <CardDescription>
              Review your previously generated study materials.
            </CardDescription>
          </div>
           <Button asChild>
            <Link href="/">
              <PlusCircle className="mr-2 h-4 w-4" />
              New Study Set
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold">No History Found</h3>
              <p className="text-muted-foreground mt-2">
                Sign in to save and view your study history.
              </p>
              <Button asChild className="mt-4">
                <Link href="/">Create a Study Set</Link>
              </Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
