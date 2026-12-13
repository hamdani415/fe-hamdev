import { Suspense } from "react";
import Minimalis from "./minimalis";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Minimalis />
    </Suspense>
  );
}