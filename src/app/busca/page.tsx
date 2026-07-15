import { Suspense } from "react";
import { BuscaClient } from "@/components/busca-client";

export default function BuscaPage() {
  return (
    <Suspense>
      <BuscaClient />
    </Suspense>
  );
}
