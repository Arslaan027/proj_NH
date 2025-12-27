import { Spinner } from "@heroui/react";

export default function LoadingSpinner() {
  return (
    <div className="flex gap-4">
      <Spinner size="lg" />
    </div>
  );
}
