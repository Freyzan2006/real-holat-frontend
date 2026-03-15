import { Button } from "@/shared/components/ui/button";
import { Textarea } from "@/shared/components/ui/textarea";

export function TextareaButton() {
  return (
    <div className="grid w-full gap-2">
      <Textarea
        placeholder="Type your message here."
        className="min-h-20 focus-visible:ring-ring focus-visible:ring-offset-2 resize-none"
      />
      <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
        Send message
      </Button>
    </div>
  );
}
