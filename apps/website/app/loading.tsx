import { LogoLoader } from "@/components/brand/logo";

export default function Loading() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <LogoLoader className="size-16" label="Loading page" />
    </div>
  );
}
