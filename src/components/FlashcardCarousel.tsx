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
    
    doc.setFontSize(22);
    doc.text("Flashcards", 105, 20, { align: 'center' });

    flashcards.forEach((card, index) => {
      if (index > 0) {
        doc.addPage();
      }
      doc.setFontSize(16);
      doc.text("Front:", 20, 30);
      doc.setFontSize(12);
      const frontLines = doc.splitTextToSize(card.front, 170);
      doc.text(frontLines, 20, 40);

      doc.setLineDash([2, 2], 0);
      doc.line(20, doc.getTextDimensions(frontLines).h + 45, 190, doc.getTextDimensions(frontLines).h + 45);

      doc.setFontSize(16);
      doc.text("Back:", 20, doc.getTextDimensions(frontLines).h + 60);
      doc.setFontSize(12);
      const backLines = doc.splitTextToSize(card.back, 170);
      doc.text(backLines, 20, doc.getTextDimensions(frontLines).h + 70);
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
