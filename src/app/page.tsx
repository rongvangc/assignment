"use client";
// Dashboard page: fetches animals via React Query every 60s
// Validates response with Zod schema and renders shadcn UI components
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  AnimalsResponseSchema,
  speciesIcon,
  speciesTheme,
  type Animal,
} from "@/lib/zoo";
import { useQuery } from "@tanstack/react-query";
import {
  Droplet,
  ForkKnife,
  PawPrint,
  RefreshCcw,
  Sparkles,
} from "lucide-react";
import { useState } from "react";

async function fetchAnimals(): Promise<Animal[]> {
  const res = await fetch("/api/animals", { cache: "no-store" });
  const json = await res.json();
  const parsed = AnimalsResponseSchema.parse(json);
  return parsed.animals;
}

export default function Home() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["animals"],
    queryFn: fetchAnimals,
    refetchInterval: 60_000,
  });

  const [selected, setSelected] = useState<Animal | null>(null);

  return (
    <div className="min-h-dvh bg-zinc-50 dark:bg-neutral-900">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex items-center justify-between">
          <h1 className="flex items-center gap-2 text-2xl font-semibold tracking-tight">
            <PawPrint className="h-6 w-6" /> Zoo Dashboard
          </h1>
          <Button variant="outline" className="gap-2" onClick={() => refetch()}>
            <RefreshCcw className="h-4 w-4" /> Refresh
          </Button>
        </div>
        {isLoading && (
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <RefreshCcw className="h-4 w-4 animate-spin" />
            Loading animals…
          </div>
        )}
        {isError && (
          <p className="mt-6 text-sm text-red-600">Failed to load data</p>
        )}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data?.map((a) => {
            const theme = speciesTheme(a.species);
            return (
              <Card
                key={a.id}
                className="relative overflow-hidden p-5 border hover:shadow-md transition"
                onClick={() => setSelected(a)}
              >
                <div className="flex flex-col gap-3">
                  <Avatar className="w-full h-32 rounded-xl">
                    <AvatarFallback className="rounded-xl text-5xl">
                      {speciesIcon(a.species)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-center">
                    <div className="text-lg font-semibold tracking-tight">
                      {a.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {a.species} • {a.enclosure}
                    </div>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                    <Badge variant="outline">{a.diet}</Badge>
                    <Badge variant="outline">{a.region}</Badge>
                    <Badge variant="outline">Caretaker: {a.caretaker}</Badge>
                  </div>
                  <p className="mt-2 text-center text-sm text-muted-foreground">
                    {a.bio.length > 140 ? a.bio.slice(0, 140) + "…" : a.bio}
                  </p>
                </div>

                <div
                  className={`absolute right-3 top-3 ${theme.badge} rounded-full px-2 py-1 text-[10px] font-medium uppercase tracking-wide`}
                >
                  {a.species}
                </div>

                <div className="mt-4 space-y-4">
                  <div>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <ForkKnife className="h-3 w-3" /> Hunger
                      </span>
                      <span>{a.needs.hunger}%</span>
                    </div>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger className="w-full">
                          <Progress
                            value={a.needs.hunger}
                            className="h-2"
                            trackClassName="bg-rose-200/50"
                            indicatorClassName="bg-gradient-to-r from-rose-500 via-orange-500 to-amber-400"
                          />
                        </TooltipTrigger>
                        <TooltipContent>Hunger</TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <Droplet className="h-3 w-3" /> Thirst
                      </span>
                      <span>{a.needs.thirst}%</span>
                    </div>
                    <Progress
                      value={a.needs.thirst}
                      className="h-2"
                      trackClassName="bg-sky-200/50"
                      indicatorClassName="bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-500"
                    />
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <Sparkles className="h-3 w-3" /> Hygiene
                      </span>
                      <span>{a.needs.hygiene}%</span>
                    </div>
                    <Progress
                      value={a.needs.hygiene}
                      className="h-2"
                      trackClassName="bg-emerald-200/50"
                      indicatorClassName="bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500"
                    />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="sm:max-w-3xl">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <PawPrint className="h-5 w-5" /> {selected.name}
                </DialogTitle>
                <DialogDescription>
                  {selected.species} in {selected.enclosure}
                </DialogDescription>
              </DialogHeader>
              <div className="mt-4 grid gap-6 md:grid-cols-2">
                <div>
                  <Avatar className="w-full h-40 rounded-xl">
                    <AvatarFallback className="rounded-xl text-6xl">
                      {speciesIcon(selected.species)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge variant="outline">{selected.diet}</Badge>
                    <Badge variant="outline">{selected.region}</Badge>
                    <Badge variant="outline">
                      Temperament: {selected.temperament}
                    </Badge>
                    <Badge variant="outline">
                      Activity: {selected.activity}
                    </Badge>
                    {selected.endangered && (
                      <Badge variant="destructive">Endangered</Badge>
                    )}
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-lg border p-3">
                      <div className="text-muted-foreground">Age</div>
                      <div className="font-medium">{selected.age} yrs</div>
                    </div>
                    <div className="rounded-lg border p-3">
                      <div className="text-muted-foreground">Weight</div>
                      <div className="font-medium">{selected.weightKg} kg</div>
                    </div>
                    <div className="rounded-lg border p-3">
                      <div className="text-muted-foreground">Health</div>
                      <div className="font-medium">
                        {selected.healthScore}/100
                      </div>
                    </div>
                    <div className="rounded-lg border p-3">
                      <div className="text-muted-foreground">Caretaker</div>
                      <div className="font-medium">{selected.caretaker}</div>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="space-y-4">
                    <div>
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <ForkKnife className="h-3 w-3" /> Hunger
                        </span>
                        <span>{selected.needs.hunger}%</span>
                      </div>
                      <Progress
                        value={selected.needs.hunger}
                        className="h-2"
                        trackClassName="bg-rose-200/50"
                        indicatorClassName="bg-gradient-to-r from-rose-500 via-orange-500 to-amber-400"
                      />
                      <div className="mt-1 text-xs text-muted-foreground">
                        Last fed {selected.lastFedMinutes} minutes ago
                      </div>
                    </div>

                    <div>
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Droplet className="h-3 w-3" /> Thirst
                        </span>
                        <span>{selected.needs.thirst}%</span>
                      </div>
                      <Progress
                        value={selected.needs.thirst}
                        className="h-2"
                        trackClassName="bg-sky-200/50"
                        indicatorClassName="bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-500"
                      />
                      <div className="mt-1 text-xs text-muted-foreground">
                        Last watered {selected.lastWaterMinutes} minutes ago
                      </div>
                    </div>

                    <div>
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Sparkles className="h-3 w-3" /> Hygiene
                        </span>
                        <span>{selected.needs.hygiene}%</span>
                      </div>
                      <Progress
                        value={selected.needs.hygiene}
                        className="h-2"
                        trackClassName="bg-emerald-200/50"
                        indicatorClassName="bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500"
                      />
                      <div className="mt-1 text-xs text-muted-foreground">
                        Last cleaned {selected.lastCleanedMinutes} minutes ago
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 rounded-lg border p-4 text-sm leading-relaxed text-muted-foreground">
                    {selected.bio}
                  </div>
                  <div className="mt-4 rounded-lg border p-4 text-sm">
                    <div className="font-medium">About Species</div>
                    <div className="mt-2 grid grid-cols-2 gap-3 text-muted-foreground">
                      <div>
                        <div className="text-xs">Habitat</div>
                        <div className="text-sm text-foreground">
                          {selected.info.habitat}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs">Lifespan</div>
                        <div className="text-sm text-foreground">
                          {selected.info.lifespanYears} years
                        </div>
                      </div>
                      <div>
                        <div className="text-xs">Conservation</div>
                        <div className="text-sm text-foreground">
                          {selected.info.conservationStatus}
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 text-muted-foreground">
                      {selected.info.funFact}
                    </div>
                    <div className="mt-3">
                      <Button variant="link" asChild>
                        <a
                          href={selected.info.wikiUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Learn more
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <Button variant="secondary" onClick={() => setSelected(null)}>
                  Close
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
