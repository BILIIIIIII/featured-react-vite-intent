import { Skeleton } from "@/shared/ui/skeleton";

export function ProductLoading() {
  return (
    <div className="grid grid-cols-2 gap-2">
      <Skeleton className="h-[200px] bg-slate-100" />
      <Skeleton className="h-[200px] bg-slate-100" />
      <Skeleton className="h-[200px] bg-slate-100" />
      <Skeleton className="h-[200px] bg-slate-100" />
    </div>
  );
}
