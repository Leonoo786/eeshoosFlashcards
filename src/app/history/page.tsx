'use client';

import { useMemo } from 'react';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { BookOpen, FileText, Loader2, Frown, PlusCircle } from 'lucide-react';
import Link from 'next/link';
import { WithId } from '@/firebase/firestore/use-collection';
import { Document } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { Button } from '@/components/ui/button';

function HistoryItem({ item }: { item: WithId<Document> }) {
  return (
    <Link href={`/history/${item.id}`} passHref>
      <Card className="hover:border-primary hover:shadow-lg transition-all cursor-pointer">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div>
              <CardTitle className="text-lg leading-tight line-clamp-2">{item.filename}</CardTitle>
              <CardDescription className="mt-1 text-xs">
                Saved {formatDistanceToNow(item.uploadDate.toDate(), { addSuffix: true })}
              </CardDescription>
            </div>
            <FileText className="h-8 w-8 text-muted-foreground shrink-0" />
          </div>
        </CardHeader>
      </Card>
    </Link>
  );
}


function HistorySkeleton() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
                <Card key={i}>
                    <CardHeader>
                         <div className="flex items-start justify-between gap-4">
                            <div>
                                <Skeleton className="h-5 w-40 mb-2" />
                                <Skeleton className="h-4 w-28" />
                            </div>
                             <Skeleton className="h-8 w-8 rounded-full" />
                         </div>
                    </CardHeader>
                </Card>
            ))}
        </div>
    )
}


export default function HistoryPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const documentsQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(collection(firestore, 'users', user.uid, 'documents'), orderBy('uploadDate', 'desc'));
  }, [user, firestore]);
  
  const { data: documents, isLoading, error } = useCollection<Document>(documentsQuery);

  const renderContent = () => {
    if (isLoading) {
      return <HistorySkeleton />;
    }

    if (error) {
      return (
        <Alert variant="destructive" className="max-w-lg mx-auto">
          <Frown className="h-4 w-4" />
          <AlertTitle>Error Loading History</AlertTitle>
          <AlertDescription>
            There was a problem fetching your saved items. Please try again later.
          </AlertDescription>
        </Alert>
      );
    }
    
    if (!documents || documents.length === 0) {
      return (
         <div className="text-center py-16">
            <BookOpen className="mx-auto h-12 w-12 text-muted-foreground" />
            <h2 className="mt-4 text-xl font-semibold">No Saved History</h2>
            <p className="mt-2 text-muted-foreground">
                You haven&apos;t saved any study materials yet.
            </p>
            <Link href="/" passHref>
                <Button className="mt-6">Generate Materials</Button>
            </Link>
         </div>
      );
    }
    
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {documents.map((doc) => (
          <HistoryItem key={doc.id} item={doc} />
        ))}
      </div>
    );
  };
  
  return (
    <div className="container mx-auto py-8">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your History</h1>
          <p className="text-muted-foreground">Review your previously generated study materials.</p>
        </div>
        <Link href="/" passHref>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            New Flashcard
          </Button>
        </Link>
      </div>
      {renderContent()}
    </div>
  );
}
