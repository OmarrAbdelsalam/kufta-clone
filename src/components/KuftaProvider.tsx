"use client";

import { allBranches, getById } from "@/data/menu";
import { StoreProvider, type StoreConfig } from "@/lib/store";
import Shell from "./Shell";

const config: StoreConfig = {
  storageKey: "kufta",
  basePrice: (id) => getById(id)?.price ?? 0,
  branchName: (id) => allBranches.find((b) => b.id === id)?.name,
};

export default function KuftaProvider({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider config={config}>
      <Shell>{children}</Shell>
    </StoreProvider>
  );
}
