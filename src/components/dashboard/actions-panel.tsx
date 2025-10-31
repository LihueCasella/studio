"use client";

import { useState, useTransition } from 'react';
import type { User, ActivityType } from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ZONES, RECIPES, DUNGEONS, ITEMS } from '@/lib/data';
import { farm, craft, fight } from '@/app/actions';
import { Leaf, Hammer, Swords, Bot, Loader2, Axe, Anchor, Footprints, Pickaxe } from 'lucide-react';
import RecommendationPanel from './recommendation-panel';

type ActionsPanelProps = {
  user: User;
  setUser: React.Dispatch<React.SetStateAction<User>>;
  addLog: (message: string) => void;
};

export default function ActionsPanel({ user, setUser, addLog }: ActionsPanelProps) {
  const [isPending, startTransition] = useTransition();
  
  const [selectedZone, setSelectedZone] = useState(Object.keys(ZONES)[0]);
  const [selectedRecipe, setSelectedRecipe] = useState(Object.keys(RECIPES)[0]);
  const [selectedDungeon, setSelectedDungeon] = useState(Object.keys(DUNGEONS)[0]);
  
  const handleAction = (action: () => Promise<any>) => {
    startTransition(async () => {
      const result = await action();
      if (Array.isArray(result.messages)) {
        result.messages.forEach(addLog);
      } else {
        addLog(result.message);
      }
      if (result.updatedUser) {
        setUser(result.updatedUser);
      }
    });
  };

  const FarmButton = ({ activity }: { activity: ActivityType }) => {
    const icons: Record<ActivityType, React.ReactNode> = {
      mining: <Pickaxe className="mr-2 h-4 w-4" />,
      woodcutting: <Axe className="mr-2 h-4 w-4" />,
      fishing: <Anchor className="mr-2 h-4 w-4" />,
      hunting: <Footprints className="mr-2 h-4 w-4" />,
    };

    return (
      <Button onClick={() => handleAction(() => farm(user, selectedZone, activity))} disabled={isPending} className="w-full sm:w-auto">
        {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : icons[activity]}
        {activity.charAt(0).toUpperCase() + activity.slice(1)}
      </Button>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Actions</CardTitle>
        <CardDescription>Engage in activities to progress and gather resources.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="farm">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
            <TabsTrigger value="farm"><Leaf className="mr-0 md:mr-2 h-4 w-4"/><span className="hidden md:inline">Gather</span></TabsTrigger>
            <TabsTrigger value="craft"><Hammer className="mr-0 md:mr-2 h-4 w-4"/><span className="hidden md:inline">Craft</span></TabsTrigger>
            <TabsTrigger value="combat"><Swords className="mr-0 md:mr-2 h-4 w-4"/><span className="hidden md:inline">Combat</span></TabsTrigger>
            <TabsTrigger value="ai"><Bot className="mr-0 md:mr-2 h-4 w-4"/><span className="hidden md:inline">AI Guide</span></TabsTrigger>
          </TabsList>
          
          <TabsContent value="farm" className="mt-4">
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">Select a zone and activity. Better tools grant access to new zones.</p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-2 mb-2">
                <Select value={selectedZone} onValueChange={setSelectedZone}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Select a zone" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(ZONES).map(zone => (
                      <SelectItem key={zone.id} value={zone.id}>{zone.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                <FarmButton activity="mining" />
                <FarmButton activity="woodcutting" />
                <FarmButton activity="fishing" />
                <FarmButton activity="hunting" />
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="craft" className="mt-4">
            <div className="space-y-4">
               <p className="text-sm text-muted-foreground">Craft new items and equipment using your resources.</p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
                    <Select value={selectedRecipe} onValueChange={setSelectedRecipe}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a recipe" />
                    </SelectTrigger>
                    <SelectContent>
                        {Object.values(RECIPES).map(recipe => (
                        <SelectItem key={recipe.id} value={recipe.id}>{recipe.name}</SelectItem>
                        ))}
                    </SelectContent>
                    </Select>
                    <Button onClick={() => handleAction(() => craft(user, selectedRecipe))} disabled={isPending} className="w-full sm:w-auto">
                      {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Craft
                    </Button>
                </div>
                {selectedRecipe && RECIPES[selectedRecipe] && (
                    <Alert>
                        <AlertTitle>{RECIPES[selectedRecipe].name}</AlertTitle>
                        <AlertDescription>
                            <p>Result: {RECIPES[selectedRecipe].resultQuantity}x {ITEMS[RECIPES[selectedRecipe].resultId].name}</p>
                            <p className="font-semibold mt-2">Requirements:</p>
                            <ul className="list-disc pl-5">
                                {Object.entries(RECIPES[selectedRecipe].requirements).map(([itemId, qty]) => (
                                    <li key={itemId}>{ITEMS[itemId].name}: {qty} (You have: {user.inventory[itemId] || 0})</li>
                                ))}
                            </ul>
                        </AlertDescription>
                    </Alert>
                )}
            </div>
          </TabsContent>

          <TabsContent value="combat" className="mt-4">
            <div className="space-y-4">
               <p className="text-sm text-muted-foreground">Challenge dungeons to test your might and earn rare rewards. Better weapons are required for tougher dungeons.</p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
                    <Select value={selectedDungeon} onValueChange={setSelectedDungeon}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a dungeon" />
                    </SelectTrigger>
                    <SelectContent>
                        {Object.values(DUNGEONS).map(dungeon => (
                        <SelectItem key={dungeon.id} value={dungeon.id}>{dungeon.name}</SelectItem>
                        ))}
                    </SelectContent>
                    </Select>
                    <Button onClick={() => handleAction(() => fight(user, selectedDungeon))} disabled={isPending} className="w-full sm:w-auto">
                      {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Enter Dungeon
                    </Button>
                </div>
            </div>
          </TabsContent>

          <TabsContent value="ai" className="mt-4">
            <RecommendationPanel user={user} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}