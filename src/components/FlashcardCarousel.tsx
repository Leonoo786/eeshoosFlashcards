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
import jsPDF from "jspdf";

type FlashcardCarouselProps = {
  flashcards: FlashcardType[];
};

export function FlashcardCarousel({ flashcards }: FlashcardCarouselProps) {
  
  const handleExport = () => {
    const doc = new jsPDF();
    
    flashcards.forEach((card, index) => {
      if (index > 0) {
        doc.addPage();
      }
      
      // Front of the card
      doc.setFontSize(16);
      doc.text("Front:", 10, 20);
      doc.setFontSize(12);
      doc.text(card.front, 10, 30, { maxWidth: 190 });

      // Back of the card
      doc.setFontSize(16);
      doc.text("Back:", 10, 100);
      doc.setFontSize(12);
      doc.text(card.back, 10, 110, { maxWidth: 190 });
    });

    doc.save("flashcards.pdf");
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
          Export to PDF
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
