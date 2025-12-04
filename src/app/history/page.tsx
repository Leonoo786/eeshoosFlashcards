'use client';

import { useFirestore, useUser } from '@/firebase';
import { useCollection } from 'react-firebase-hooks/firestore';
import { collection, orderBy, query } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { format, fromUnixTime } from 'date-fns';
import { Loader2, PlusCircle } from 'lucide-react';
import type { Document } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

function DocumentRow({ document }: { document: Document }) {
  const uploadDate = document.uploadDate ? fromUnixTime(document.uploadDate.seconds) : new Date();

  return (
    <TableRow>
      <TableCell className="font-medium">{document.filename}</TableCell>
      <TableCell className="hidden md:table-cell">{format(uploadDate, 'PPP')}</TableCell>
      <TableCell className="text-right">
        <Button asChild variant="outline" size="sm">
          <Link href={`/history/${document.id}`}>View</Link>
        </Button>
      </TableCell>
    </TableRow>
  );
}

export default function HistoryPage() {
  const firestore = useFirestore();
  const { user, loading: userLoading } = useUser();

  const documentsRef = user ? collection(firestore, 'users', user.uid, 'documents') : null;
  const documentsQuery = documentsRef ? query(documentsRef, orderBy('uploadDate', 'desc')) : null;

  const [value, loading, error] = useCollection(documentsQuery);

  const documents = value?.docs.map(doc => ({ id: doc.id, ...doc.data() } as Document));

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
          {userLoading || loading ? (
            <div className="flex justify-center items-center h-48">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : error ? (
            <Alert variant="destructive">
              <AlertTitle>Error loading documents</AlertTitle>
              <AlertDescription>{error.message}</AlertDescription>
            </Alert>
          ) : !user ? (
             <Alert>
              <AlertTitle>Please Log In</AlertTitle>
              <AlertDescription>You need to be logged in to view your study history.</AlertDescription>
            </Alert>
          ) : documents && documents.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Filename</TableHead>
                  <TableHead className="hidden md:table-cell">Date</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {documents.map((doc) => (
                  <DocumentRow key={doc.id} document={doc} />
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold">No History Found</h3>
              <p className="text-muted-foreground mt-2">
                You haven't generated any study materials yet.
              </p>
              <Button asChild className="mt-4">
                <Link href="/">Create Your First Study Set</Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
