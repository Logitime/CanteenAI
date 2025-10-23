
"use client";

import { audiences, type Audience } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users } from "lucide-react";

interface DemographicsSimulatorProps {
  onDetect: (audience: Audience | null) => void;
}

export default function DemographicsSimulator({
  onDetect,
}: DemographicsSimulatorProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center">
            <Users className="mr-2"/> Audience Simulator
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">
          Click a button to simulate detecting a person from an audience group. Click again to clear.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {audiences.map((audience) => (
            <Button
              key={audience.label}
              variant="outline"
              onClick={() => onDetect(audience)}
            >
              {audience.label}
            </Button>
          ))}
            <Button
              variant="secondary"
              onClick={() => onDetect(null)}
            >
              Clear Detection
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
