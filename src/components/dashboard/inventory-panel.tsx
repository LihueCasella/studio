import React, { useState } from 'react';
import type { User, Item } from '@/lib/types';
import { ITEMS } from '@/lib/data';
import { sellItem } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Backpack, Coins } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger, DialogClose } from '@/components/ui/dialog';

type InventoryPanelProps = {
  user: User;
  equippedItems: Record<string, Item>;
  onActionComplete: (result: any) => void;
};

const slotNameMapping: Record<string, string> = {
  main_hand: "Main Hand",
  chest: "Chest",
  mining: "Mining Tool",
  woodcutting: "Woodcutting Tool",
  fishing: "Fishing Tool",
  hunting: "Hunting Tool",
}

function SellItemDialog({ user, item, onActionComplete }: { user: User, item: Item, onActionComplete: (result: any) => void }) {
    const [quantity, setQuantity] = useState(1);
    const [isOpen, setIsOpen] = useState(false);
    const maxQuantity = user.inventory[item.id] || 1;
    const salePrice = Math.floor(item.sellPrice * 0.7 * quantity);

    const handleSell = async () => {
        const result = await sellItem(user, item.id, quantity);
        onActionComplete(result);
        if (result.updatedUser) {
            setIsOpen(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div className="flex flex-col items-center justify-center p-2 bg-secondary rounded-md text-center aspect-square cursor-pointer hover:bg-muted" onClick={() => setIsOpen(true)}>
                        <span className="text-lg font-bold">{user.inventory[item.id]}</span>
                        <span className="text-xs text-muted-foreground truncate w-full">{item.name}</span>
                    </div>
                </TooltipTrigger>
                <TooltipContent>
                    <p className="font-semibold">{item.name}</p>
                    <p>{item.description}</p>
                    {item.type !== 'quest' && <p className="text-primary text-xs">Click to sell</p>}
                </TooltipContent>
            </Tooltip>

            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Sell {item.name}</DialogTitle>
                    <DialogDescription>
                        You have {maxQuantity} {item.name}. How many would you like to sell? You will receive 70% of the item's value.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex items-center space-x-2 my-4">
                    <Input 
                        type="number" 
                        value={quantity} 
                        onChange={(e) => {
                            const val = parseInt(e.target.value);
                            if (val > 0 && val <= maxQuantity) {
                                setQuantity(val);
                            }
                        }}
                        min="1"
                        max={maxQuantity}
                    />
                    <Button onClick={() => setQuantity(maxQuantity)}>Max</Button>
                </div>
                <p className="text-center font-semibold">Total Sale: {salePrice}g</p>
                <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button onClick={handleSell}>Sell</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default function InventoryPanel({ user, equippedItems, onActionComplete }: InventoryPanelProps) {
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
                  if (item.type === 'quest') {
                      return (
                         <Tooltip key={itemId}>
                            <TooltipTrigger asChild>
                                <div className="flex flex-col items-center justify-center p-2 bg-secondary rounded-md text-center aspect-square cursor-default">
                                    {item.icon && <item.icon className="w-6 h-6 mb-1 text-primary" />}
                                    <span className="text-lg font-bold">{quantity}</span>
                                    <span className="text-xs text-muted-foreground truncate w-full">{item.name}</span>
                                </div>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p className="font-semibold">{item.name}</p>
                                <p>{item.description}</p>
                                <p className="text-destructive text-xs">Cannot be sold.</p>
                            </TooltipContent>
                        </Tooltip>
                      )
                  }
                  return <SellItemDialog key={itemId} user={user} item={item} onActionComplete={onActionComplete} />;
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
