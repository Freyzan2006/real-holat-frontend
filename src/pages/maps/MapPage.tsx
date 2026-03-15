// src/pages/MapPage.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Switch } from "@/shared/components/ui/switch";
import { Label } from "@/shared/components/ui/label";
import { useState } from "react";
import Map from "@/features/map/ui/map";


export default function MapPage() {
  const [showAll, setShowAll] = useState(true);
  const [flyTo, setFlyTo] = useState(false);

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle>🗺 Карта Узбекистана</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 -z-0">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Switch
                id="show-cities"
                checked={showAll}
                onCheckedChange={setShowAll}
              />
              <Label htmlFor="show-cities">Показать все города</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch
                id="fly-tashkent"
                checked={flyTo}
                onCheckedChange={setFlyTo}
              />
              <Label htmlFor="fly-tashkent">Центр на Ташкент</Label>
            </div>
          </div>

          <Map
            height="520px"
            showAllCities={showAll}
            flyToCapital={flyTo}
          />
        </CardContent>
      </Card>
    </div>
  );
}