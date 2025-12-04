import type { Flashcard as FlashcardType } from "@/lib/types";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card } from "./ui/card";
import { Flashcard } from "./Flashcard";
import { Button } from "./ui/button";
import { Download } from "lucide-react";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

type FlashcardCarouselProps = {
  flashcards: FlashcardType[];
};

export function FlashcardCarousel({ flashcards }: FlashcardCarouselProps) {
  
  const handleExport = () => {
    const jsonString = JSON.stringify(flashcards, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "flashcards.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Flashcards</CardTitle>
          <CardDescription>
            Click on a card to flip it. Use arrows to navigate.
          </CardDescription>
        </div>
        <Button variant="outline" size="sm" onClick={handleExport}>
          <Download className="mr-2 h-4 w-4" />
          Export to JSON
        </Button>
      </CardHeader>
      <CardContent>
        <Carousel className="w-full">
          <CarouselContent>
            {flashcards.map((card, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <div className="aspect-video">
                    <Flashcard front={card.front} back={card.back} />
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="ml-12" />
          <CarouselNext className="mr-12" />
        </Carousel>
      </CardContent>
    </Card>
  );
}
