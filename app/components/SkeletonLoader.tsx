export function SkeletonBox({
  width = "w-full",
  height = "h-4",
  className = "",
}: {
  width?: string;
  height?: string;
  className?: string;
}) {
  return (
    <div
      className={`${width} ${height} ${className} shimmer-loader rounded bg-gray-800`}
    />
  );
}

export function SkeletonProjectCard() {
  return (
    <div className="glass-dark rounded-lg overflow-hidden p-4 space-y-4 h-full animate-pulse">
      <SkeletonBox height="h-48" className="rounded-lg" />
      <SkeletonBox height="h-6" width="w-3/4" />
      <SkeletonBox height="h-4" width="w-full" />
      <SkeletonBox height="h-4" width="w-5/6" />
      <div className="flex gap-2 pt-2">
        <SkeletonBox height="h-3" width="w-16" className="rounded-full" />
        <SkeletonBox height="h-3" width="w-16" className="rounded-full" />
        <SkeletonBox height="h-3" width="w-16" className="rounded-full" />
      </div>
    </div>
  );
}

export function SkeletonSkillItem() {
  return (
    <div className="space-y-2 animate-pulse">
      <SkeletonBox height="h-4" width="w-3/4" />
      <div className="flex gap-2 flex-wrap pt-2">
        <SkeletonBox height="h-3" width="w-12" className="rounded-full" />
        <SkeletonBox height="h-3" width="w-12" className="rounded-full" />
        <SkeletonBox height="h-3" width="w-12" className="rounded-full" />
      </div>
    </div>
  );
}

export function SkeletonAboutSection() {
  return (
    <div className="space-y-4 animate-pulse">
      <SkeletonBox height="h-6" width="w-1/2" />
      <SkeletonBox height="h-4" width="w-full" />
      <SkeletonBox height="h-4" width="w-full" />
      <SkeletonBox height="h-4" width="w-3/4" />
    </div>
  );
}

export function SkeletonContactForm() {
  return (
    <div className="space-y-4 animate-pulse w-full max-w-md">
      <SkeletonBox height="h-10" width="w-full" className="rounded-lg" />
      <SkeletonBox height="h-10" width="w-full" className="rounded-lg" />
      <SkeletonBox height="h-24" width="w-full" className="rounded-lg" />
      <SkeletonBox height="h-10" width="w-full" className="rounded-lg" />
    </div>
  );
}
