"use client";

import { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { cn } from "@/lib/utils";
import { RotateCcw } from "lucide-react";

type FlashcardProps = {
  front: string;
  back: string;
};

export function Flashcard({ front, back }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="group w-full h-full perspective-1000"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div
        className={cn(
          "card-3d relative w-full h-full rounded-lg",
          isFlipped && "is-flipped"
        )}
      >
        {/* Front of the card */}
        <Card className="card-face absolute w-full h-full flex items-center justify-center">
          <CardContent className="p-6 text-center">
            <p className="text-xl font-semibold">{front}</p>
          </CardContent>
          <div className="absolute bottom-4 right-4 text-muted-foreground/50 group-hover:text-muted-foreground transition-colors">
            <RotateCcw className="w-4 h-4"/>
          </div>
        </Card>

        {/* Back of the card */}
        <Card className="card-face card-back absolute w-full h-full flex items-center justify-center bg-secondary">
          <CardContent className="p-6 text-center">
            <p className="text-lg">{back}</p>
          </CardContent>
           <div className="absolute bottom-4 right-4 text-muted-foreground/50 group-hover:text-muted-foreground transition-colors">
            <RotateCcw className="w-4 h-4"/>
          </div>
        </Card>
      </div>
    </div>
  );
}
