
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { useState } from "react";
import Map from "@/features/map/ui/map";
import { Checkbox } from "@/shared/components/ui/checkbox";
import { useTranslation } from "react-i18next";

export default function MapPage() {
  const [showAll, setShowAll] = useState(true);
  const [flyTo, setFlyTo] = useState(false);
  const { t } = useTranslation();

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle>{t('map.title')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 -z-0">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Checkbox
                checked={showAll}
                onCheckedChange={(val) => setShowAll(Boolean(val))}
              />
              <span className="text-sm">{t('map.all_cities')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox
                checked={flyTo}
                onCheckedChange={(val) => setFlyTo(Boolean(val))}
              />
              <span className="text-sm">{t('map.tashkent')}</span>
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
