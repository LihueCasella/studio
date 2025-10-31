"use client";

import { useState } from 'react';
import { recommendItem, ItemRecommendationOutput } from '@/ai/flows/item-recommendation';
import type { User } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, Loader2, ServerCrash } from 'lucide-react';

type RecommendationPanelProps = {
  user: User;
};

export default function RecommendationPanel({ user }: RecommendationPanelProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<ItemRecommendationOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGetRecommendation = async () => {
    setIsLoading(true);
    setError(null);
    setRecommendation(null);
    try {
      // For this prototype, skills are not implemented in the user object
      const userSkills: string[] = []; 
      const result = await recommendItem({
        userEquipment: user.equipment,
        userSkills: userSkills,
        availableResources: user.inventory,
      });
      setRecommendation(result);
    } catch (e) {
      console.error(e);
      setError("Failed to get a recommendation. The AI might be taking a break.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">AI Progression Guide</h3>
      <p className="text-sm text-muted-foreground">
        Not sure what to do next? Ask our AI for a personalized recommendation based on your current progress.
      </p>
      <Button onClick={handleGetRecommendation} disabled={isLoading}>
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Thinking...
          </>
        ) : (
          <>
            <Lightbulb className="mr-2 h-4 w-4" />
            Get Recommendation
          </>
        )}
      </Button>
      {error && (
        <Card className="border-destructive">
          <CardHeader className="flex flex-row items-center gap-4 space-y-0">
             <ServerCrash className="h-6 w-6 text-destructive" />
            <div>
              <CardTitle>Error</CardTitle>
              <CardDescription>{error}</CardDescription>
            </div>
          </CardHeader>
        </Card>
      )}
      {recommendation && (
        <Card className="bg-gradient-to-br from-primary/10 to-background border-primary/50">
          <CardHeader>
            <CardTitle className="text-primary flex items-center">
              <Lightbulb className="mr-2 h-5 w-5" />
              AI Suggestion
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold">Recommendation:</h4>
              <p className="text-muted-foreground">{recommendation.recommendation}</p>
            </div>
            <Separator />
            <div>
              <h4 className="font-semibold">Reasoning:</h4>
              <p className="text-muted-foreground">{recommendation.reasoning}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
