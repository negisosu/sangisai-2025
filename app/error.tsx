"use client";

import { useEffect } from "react";
import { Frown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { dotGothic } from "@/lib/fonts";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const handleReturnHome = () => {
    window.location.href = "/";
  };

  return (
    <div
      className={`${dotGothic.className} min-h-screen flex flex-col items-center justify-center p-4 gap-6`}
    >
      <Frown className="w-20 h-20 text-destructive" />
      <p className="text-xl md:text-2xl text-center">エラーが発生しました</p>
      <Button size="lg" onClick={handleReturnHome}>
        トップページに戻る
      </Button>
    </div>
  );
}
