"use client";

import { useState } from 'react';
import { initialUser, ITEMS } from '@/lib/data';
import type { User, Item } from '@/lib/types';
import ProfilePanel from '@/components/dashboard/profile-panel';
import InventoryPanel from '@/components/dashboard/inventory-panel';
import ActionsPanel from '@/components/dashboard/actions-panel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function Dashboard() {
  const [user, setUser] = useState<User>(initialUser);
  const [logs, setLogs] = useState<string[]>(['Welcome to EconoQuest!']);

  const addLog = (message: string) => {
    setLogs(prev => [message, ...prev.slice(0, 9)]);
  };

  const equippedItems: Record<string, Item> = Object.entries(user.equipment).reduce((acc, [slot, itemId]) => {
    if (ITEMS[itemId]) {
      acc[slot] = ITEMS[itemId];
    }
    return acc;
  }, {} as Record<string, Item>);

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8 text-center md:text-left">
        <h1 className="text-4xl font-bold font-headline text-primary tracking-tight">EconoQuest</h1>
        <p className="text-muted-foreground">An RPG of Progression & Economy</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <ActionsPanel user={user} setUser={setUser} addLog={addLog} />
        </div>
        <div className="space-y-6">
          <ProfilePanel user={user} />
          <InventoryPanel user={user} equippedItems={equippedItems} />
          <Card>
            <CardHeader>
              <CardTitle>Activity Log</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-48 w-full pr-4">
                <div className="space-y-2 text-sm text-muted-foreground">
                  {logs.map((log, i) => (
                    <p key={i} className="animate-in fade-in-0 slide-in-from-top-2">
                      {log}
                    </p>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
