import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/components/layout";
import { VisitRegisterPage } from "@/components/visit-register";
import { PhoneOnly } from "@/ark1225/pages";
import { VISIT_ONLINE } from "@/data/prereg-mode";

// 방문 폼은 VISIT_ONLINE 이 true 일 때만 붙인다. 폼 코드는 visit-register.tsx 에 그대로 둔다.
export const Route = createFileRoute("/visit")({
  head: () => pageHead("방문예약"),
  component: Page,
});

function Page() {
  if (!VISIT_ONLINE) return <PhoneOnly title="전화로 방문예약" />;
  return <VisitRegisterPage />;
}

