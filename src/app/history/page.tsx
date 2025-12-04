'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle, Loader2 } from 'lucide-react';
import { useFirebase, useCollection, useMemoFirebase } from '@/firebase';
import { collection, orderBy, query } from 'firebase/firestore';
import type { Document } from '@/lib/types';
import { format } from 'date-fns';

export default function HistoryPage() {
  const { firestore, user } = useFirebase();

  const documentsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
      collection(firestore, `users/${user.uid}/documents`),
      orderBy('uploadDate', 'desc')
    );
  }, [firestore, user]);

  const { data: documents, isLoading } = useCollection<Document>(documentsQuery);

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
          {isLoading && (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="ml-4 text-muted-foreground">Loading your history...</p>
            </div>
          )}

          {!isLoading && documents && documents.length > 0 && (
             <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Filename</TableHead>
                  <TableHead>Date Saved</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {documents.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell className="font-medium">{doc.filename}</TableCell>
                    <TableCell>
                      {format(doc.uploadDate.toDate(), "MMMM d, yyyy 'at' h:mm a")}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button asChild variant="outline">
                        <Link href={`/history/${doc.id}`}>View</Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}

          {!isLoading && (!documents || documents.length === 0) && (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold">No History Found</h3>
              <p className="text-muted-foreground mt-2">
                You haven't saved any study sets yet.
              </p>
              <Button asChild className="mt-4">
                <Link href="/">Create a Study Set</Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
