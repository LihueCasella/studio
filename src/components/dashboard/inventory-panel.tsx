import type { User, Item } from '@/lib/types';
import { ITEMS } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Backpack } from 'lucide-react';

type InventoryPanelProps = {
  user: User;
  equippedItems: Record<string, Item>;
};

const slotNameMapping: Record<string, string> = {
  main_hand: "Main Hand",
  chest: "Chest",
  mining: "Mining Tool",
  woodcutting: "Woodcutting Tool",
  fishing: "Fishing Tool",
  hunting: "Hunting Tool",
}

export default function InventoryPanel({ user, equippedItems }: InventoryPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center"><Backpack className="mr-2 h-5 w-5" /> Inventory & Equipment</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2 text-sm">Equipment</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {Object.entries(equippedItems).map(([slot, item]) => (
                <div key={slot} className="flex items-center space-x-2 p-2 bg-secondary rounded-md">
                   {item.icon ? <item.icon className="w-5 h-5 text-accent" /> : <div className="w-5 h-5" />}
                   <div>
                     <p className="font-medium capitalize">{slotNameMapping[slot] || slot}</p>
                     <p className="text-muted-foreground">{item.name}</p>
                   </div>
                </div>
              ))}
            </div>
          </div>
          <Separator />
          <div>
            <h4 className="font-semibold mb-2 text-sm">Resources</h4>
            <TooltipProvider delayDuration={0}>
              <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                {Object.keys(user.inventory).length > 0 ? Object.entries(user.inventory).map(([itemId, quantity]) => {
                  const item = ITEMS[itemId];
                  if (!item) return null;
                  return (
                    <Tooltip key={itemId}>
                      <TooltipTrigger asChild>
                        <div className="flex flex-col items-center justify-center p-2 bg-secondary rounded-md text-center aspect-square cursor-default">
                          <span className="text-lg font-bold">{quantity}</span>
                          <span className="text-xs text-muted-foreground truncate w-full">{item.name}</span>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="font-semibold">{item.name}</p>
                        <p>{item.description}</p>
                      </TooltipContent>
                    </Tooltip>
                  );
                }) : (
                  <p className="col-span-full text-center text-sm text-muted-foreground p-4">Your inventory is empty.</p>
                )}
              </div>
            </TooltipProvider>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}