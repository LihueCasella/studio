"use client";

import { useState, useTransition } from 'react';
import type { User, ActivityType } from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ZONES, RECIPES, DUNGEONS, ITEMS } from '@/lib/data';
import { farm, craft, fight, enchantItem } from '@/app/actions';
import { Leaf, Hammer, Swords, Bot, Loader2, Axe, Anchor, Footprints, Pickaxe, Sparkles } from 'lucide-react';
import RecommendationPanel from './recommendation-panel';

type ActionsPanelProps = {
  user: User;
  onActionComplete: (result: any) => void;
};

export default function ActionsPanel({ user, onActionComplete }: ActionsPanelProps) {
  const [isPending, startTransition] = useTransition();
  
  const [selectedZone, setSelectedZone] = useState(Object.keys(ZONES)[0]);
  const [selectedRecipe, setSelectedRecipe] = useState(Object.keys(RECIPES)[0]);
  const [selectedDungeon, setSelectedDungeon] = useState(Object.keys(DUNGEONS)[0]);
  const [selectedEnchantSlot, setSelectedEnchantSlot] = useState<string>('main_hand');

  const handleAction = (action: () => Promise<any>) => {
    startTransition(async () => {
      const result = await action();
      onActionComplete(result);
    });
  };

  const FarmButton = ({ activity }: { activity: ActivityType }) => {
    const icons: Record<ActivityType, React.ReactNode> = {
      mining: <Pickaxe className="mr-2 h-4 w-4" />,
      woodcutting: <Axe className="mr-2 h-4 w-4" />,
      fishing: <Anchor className="mr-2 h-4 w-4" />,
      hunting: <Footprints className="mr-2 h-4 w-4" />,
    };
    const zone = ZONES[selectedZone];
    const isDisabled = isPending || user.level < zone.levelRequired;

    return (
      <Button onClick={() => handleAction(() => farm(user, selectedZone, activity))} disabled={isDisabled} className="w-full sm:w-auto">
        {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : icons[activity]}
        {activity.charAt(0).toUpperCase() + activity.slice(1)}
      </Button>
    );
  };

  const recipe = RECIPES[selectedRecipe];
  const dungeon = DUNGEONS[selectedDungeon];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Actions</CardTitle>
        <CardDescription>Engage in activities to progress and gather resources.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="farm">
          <TabsList className="grid w-full grid-cols-3 md:grid-cols-5">
            <TabsTrigger value="farm"><Leaf className="mr-0 md:mr-2 h-4 w-4"/><span className="hidden md:inline">Gather</span></TabsTrigger>
            <TabsTrigger value="craft"><Hammer className="mr-0 md:mr-2 h-4 w-4"/><span className="hidden md:inline">Craft</span></TabsTrigger>
            <TabsTrigger value="combat"><Swords className="mr-0 md:mr-2 h-4 w-4"/><span className="hidden md:inline">Combat</span></TabsTrigger>
            <TabsTrigger value="enchant"><Sparkles className="mr-0 md:mr-2 h-4 w-4"/><span className="hidden md:inline">Enchant</span></TabsTrigger>
            <TabsTrigger value="ai"><Bot className="mr-0 md:mr-2 h-4 w-4"/><span className="hidden md:inline">AI Guide</span></TabsTrigger>
          </TabsList>
          
          <TabsContent value="farm" className="mt-4">
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                <p className="text-sm text-muted-foreground">Select a zone and activity. Higher levels and better tools are required for new zones.</p>
                {ZONES[selectedZone] && <p className="text-sm font-semibold text-destructive">Lvl. Req: {ZONES[selectedZone].levelRequired}</p>}
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-2 mb-2">
                <Select value={selectedZone} onValueChange={setSelectedZone}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Select a zone" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(ZONES).map(zone => (
                      <SelectItem key={zone.id} value={zone.id} disabled={user.level < zone.levelRequired}>
                        {zone.name} (Lvl {zone.levelRequired}+)
                      </SelectItem>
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
               <p className="text-sm text-muted-foreground">Craft new items. Higher level recipes will become available as you progress.</p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
                    <Select value={selectedRecipe} onValueChange={setSelectedRecipe}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a recipe" />
                    </SelectTrigger>
                    <SelectContent>
                        {Object.values(RECIPES).map(r => (
                        <SelectItem key={r.id} value={r.id} disabled={user.level < r.levelRequired}>{r.name} (Lvl {r.levelRequired}+)</SelectItem>
                        ))}
                    </SelectContent>
                    </Select>
                    <Button onClick={() => handleAction(() => craft(user, selectedRecipe))} disabled={isPending || (recipe && user.level < recipe.levelRequired)} className="w-full sm:w-auto">
                      {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Craft" }
                    </Button>
                </div>
                {recipe && (
                    <Alert>
                        <AlertTitle className="flex justify-between">
                          <span>{recipe.name}</span>
                          <span className={user.level < recipe.levelRequired ? "text-destructive" : ""}>Lvl. Req: {recipe.levelRequired}</span>
                        </AlertTitle>
                        <AlertDescription>
                            <p>Result: {recipe.resultQuantity}x {ITEMS[recipe.resultId].name}</p>
                            <p className="font-semibold mt-2">Requirements:</p>
                            <ul className="list-disc pl-5">
                                {Object.entries(recipe.requirements).map(([itemId, qty]) => (
                                    <li key={itemId} className={(user.inventory[itemId] || 0) < qty ? 'text-destructive' : ''}>
                                      {ITEMS[itemId].name}: {qty} (You have: {user.inventory[itemId] || 0})
                                    </li>
                                ))}
                            </ul>
                        </AlertDescription>
                    </Alert>
                )}
            </div>
          </TabsContent>

          <TabsContent value="combat" className="mt-4">
            <div className="space-y-4">
               <p className="text-sm text-muted-foreground">Challenge dungeons to test your might, earn rewards, and find rare quest items.</p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
                    <Select value={selectedDungeon} onValueChange={setSelectedDungeon}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a dungeon" />
                    </SelectTrigger>
                    <SelectContent>
                        {Object.values(DUNGEONS).map(d => (
                           <SelectItem key={d.id} value={d.id} disabled={user.level < d.levelRequired}>{d.name} (Lvl {d.levelRequired}+)</SelectItem>
                        ))}
                    </SelectContent>
                    </Select>
                    <Button onClick={() => handleAction(() => fight(user, selectedDungeon))} disabled={isPending || (dungeon && user.level < dungeon.levelRequired)} className="w-full sm:w-auto">
                      {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Enter Dungeon" }
                    </Button>
                </div>
                 {dungeon && (
                    <Alert variant={user.level < dungeon.levelRequired ? "destructive" : "default"}>
                        <AlertTitle>Dungeon: {dungeon.name}</AlertTitle>
                        <AlertDescription>
                            <p>Level Required: {dungeon.levelRequired}</p>
                            <p>Weapon Required: {ITEMS[dungeon.minWeaponId].name}</p>
                            <p>Boss: {dungeon.boss.name}</p>
                        </AlertDescription>
                    </Alert>
                )}
            </div>
          </TabsContent>
          
          <TabsContent value="enchant" className="mt-4">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">The Shadowy Forge</h3>
               <p className="text-sm text-muted-foreground">The Shadowy Blacksmith offers to enchant your gear for a price. His methods are potent, but unpredictable. Success may bring great power, but failure could result in a curse.</p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
                    <Select value={selectedEnchantSlot} onValueChange={setSelectedEnchantSlot}>
                      <SelectTrigger>
                          <SelectValue placeholder="Select equipment to enchant" />
                      </SelectTrigger>
                      <SelectContent>
                          <SelectItem value="main_hand">Main Hand</SelectItem>
                          <SelectItem value="chest">Chest Armor</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button onClick={() => handleAction(() => enchantItem(user, selectedEnchantSlot))} disabled={isPending} className="w-full sm:w-auto">
                      {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                      Enchant
                    </Button>
                </div>
                 {user.equipment[selectedEnchantSlot] && (
                    <Alert>
                        <AlertTitle>Enchant {ITEMS[user.equipment[selectedEnchantSlot]].name}</AlertTitle>
                        <AlertDescription>
                            <p>Cost: {100 * (ITEMS[user.equipment[selectedEnchantSlot]].tier || 1)}g</p>
                            <p className="font-semibold mt-2">Outcome Probabilities:</p>
                            <ul className="list-disc pl-5">
                               <li>75% chance of a powerful bonus.</li>
                               <li>25% chance of a debilitating curse.</li>
                            </ul>
                        </AlertDescription>
                    </Alert>
                )}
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
