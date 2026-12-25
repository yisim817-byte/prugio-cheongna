import { createFileRoute, redirect } from "@tanstack/react-router";
import { PhoneOnly } from "@/ark1225/pages";
import { PREREG_ONLINE } from "@/data/prereg-mode";
import { pageHead } from "@/components/layout";
import { RegisterPage } from "@/components/landing-redesign";
export const Route = createFileRoute("/register")({
  // ARK-1205-WEB-01: 사전고객등록 재개 — ?visit=1 옛 링크만 /visit 로 보낸다(작업지시서 25 이전 방식).
  beforeLoad: ({ location }) => { const search = location.search as Record<string, unknown>; if (String(search?.visit ?? "") === "1" || location.hash === "visit") throw redirect({ to: "/visit", replace: true }); },
  head: () => pageHead("사전고객등록", "/register"),
  component: () => (PREREG_ONLINE ? <RegisterPage /> : <PhoneOnly title="전화로 사전고객등록" />),
});
