import { useEffect, useRef, useState } from "react";
import { Shell } from "@/components/layout";
import { BASIS, FLOORS, PLAN_NOTE, TYPES, UNITS, UNIT_NOTE, UNIT_TYPES, VIEW_NOTE, id, range, viewText } from "./data";
import { AreaTable, FloorPrices, OptionTable, PaymentTable, Plan, PlanSheet, UnitImg, ViewPic } from "./parts";
import { FAQ } from "./site";

const TEL = "tel:1666-6799";
function TelCard({ text = "궁금한 점은 바로 전화로" }: { text?: string }) {
  return <a className="t-tel" href={TEL}><span>{text}</span><b>1666-6799</b></a>;
}
function Qa() {
  return <dl className="t-qa">{FAQ.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>;
}

export function Home() {
  const [type, setType] = useState(UNIT_TYPES[0]);
  const [at, setAt] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const list = UNITS.filter((u) => u.type === type).sort((a, b) => Number(a.room === "복도") - Number(b.room === "복도")); // 첫 장은 침실
  const go = (n: number) => box.current?.scrollTo({ left: n * box.current.clientWidth, behavior: "smooth" });
  const pick = (ty: string) => { setType(ty); setAt(0); box.current?.scrollTo({ left: 0 }); };
  return (
    <Shell>
      <div className="nx">
        <section className="nx-w t-top" aria-label="유닛 사진">
          <div className="t-card">
            <div className="t-bars" role="group" aria-label="사진 순서">{list.map((u, n) => <button key={u.file} type="button" aria-current={n === at} aria-label={`${n + 1}번째 사진 ${u.room}`} onClick={() => go(n)} />)}</div>
            <div ref={box} className="t-swipe" tabIndex={0} aria-label="유닛 사진, 옆으로 넘기기" onScroll={(e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
              {list.map((u, n) => <figure key={u.file}><UnitImg u={u} eager={n === 0} /><figcaption>{u.type} · {u.room}</figcaption></figure>)}</div>
          </div>
          <div><h1 className="t-h">오피스텔 안을 먼저 봅니다</h1>
            <div className="t-chips" role="group" aria-label="타입 선택">{UNIT_TYPES.map((ty) => <button key={ty} type="button" aria-pressed={ty === type} onClick={() => pick(ty)}>{ty}</button>)}</div>
            <TelCard /><p className="nx-note">{UNIT_NOTE}</p></div>
        </section>
        <section className="nx-w t-sec"><h2>방 위치까지 같이 보기</h2><div className="t-tour" style={{ marginTop: 0 }}><PlanSheet type={type} /><div className="t-pill"><a href={`/unit#${id(type)}`}>{type} 방 이름을 눌러 사진 보기</a><a href={`/officetel#${id(type)}`}>{type} 공급금액 보기</a><p className="nx-note">{PLAN_NOTE}</p></div></div></section>
        <section className="nx-w t-sec"><h2>타입별 공급금액</h2><div className="t-mini">{TYPES.map((t) => <a key={t.type} href={`/officetel#${id(t.type)}`}><b>{t.type}</b><span>{range(t)}</span></a>)}</div><p className="nx-note">{BASIS}</p><p style={{ marginTop: 10, fontWeight: 700 }}>지금 계약 가능 · 계약 가능한 호실은 상담 때 안내</p></section>
        <section className="nx-w t-sec"><h2>많이 묻는 것</h2><Qa /></section>
        <section className="nx-w t-sec"><h2>납부 조건</h2><div className="t-box"><PaymentTable /></div></section>
        <section className="nx-w t-sec t-end"><h2>예약하고 오시는 길</h2><div className="t-two"><figure className="t-map"><img src="/resources/img/sub/contact_map_img_1.v4.jpg" alt="견본주택 약도" loading="lazy" /></figure>
          <div className="t-pill"><a href="/visit">온라인 방문예약</a><a href="/register">사전고객등록</a><a href="/view">높이별 주변 전경</a><a href="/commercial">상가 점포 배치 · 분양가</a><a href="/103b">아파트 103㎡B 계약 안내</a><TelCard text="전화로 방문예약" /></div></div></section>
      </div>
    </Shell>
  );
}

export function Officetel() {
  return (
    <Shell>
      <div className="nx">
        <section className="nx-w"><h1 className="t-h">오피스텔 8개 타입</h1><p className="nx-note">{BASIS}</p></section>
        <section className="nx-w t-types" style={{ marginTop: 18 }}>
          {TYPES.map((t) => (
            <article key={t.type} id={id(t.type)} className="t-type">
              <h3>{t.type}<small>전용 {t.exclusive_m2.toFixed(2)}㎡ · {t.units}실</small></h3><p className="t-won">{range(t)}</p>
              <PlanSheet type={t.type} />
              <details className="t-d"><summary>면적과 층별 공급금액</summary><AreaTable t={t} /><FloorPrices type={t.type} /></details>
            </article>
          ))}
        </section>
        <p className="nx-w nx-note">{PLAN_NOTE}</p>
        <section className="nx-w t-sec"><h2>많이 묻는 것</h2><Qa /><TelCard /></section>
        <section id="option" className="nx-w t-sec t-end"><h2>유상옵션 · 납부 조건</h2><div className="t-two"><div className="t-box"><OptionTable /></div><div className="t-box"><PaymentTable /></div></div></section>
      </div>
    </Shell>
  );
}

export function Unit() {
  const [type, setType] = useState(UNIT_TYPES[0]);
  const [n, setN] = useState(0);
  useEffect(() => {
    const read = () => { const hit = UNIT_TYPES.find((t) => `#${id(t)}` === window.location.hash); if (hit) { setType(hit); setN(0); } };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const list = UNITS.filter((u) => u.type === type);
  const u = list[n];
  const label = (i: number) => { const same = list.filter((x) => x.room === list[i].room); return same.length > 1 ? `${list[i].room} (${same.indexOf(list[i]) + 1})` : list[i].room; };
  return (
    <Shell>
      <div className="nx nx-w t-end">
        <h1 className="t-h">방 이름을 누르면 사진이 바뀝니다</h1>
        <div className="t-chips" role="group" aria-label="타입 선택">{UNIT_TYPES.map((t) => <button key={t} type="button" aria-pressed={t === type} onClick={() => { setType(t); setN(0); }}>{t}</button>)}</div>
        <div className="t-chips" role="group" aria-label="방 선택" style={{ marginTop: 10 }}>{list.map((x, i) => <button key={x.file} type="button" aria-pressed={i === n} onClick={() => setN(i)}>{label(i)}</button>)}</div>
        <div className="t-tour">
          <figure className="nx-sheet"><Plan type={type} mode="option" dot={u.dot} /><figcaption>{type} · 옵션형</figcaption></figure>
          <figure className="t-photo" aria-live="polite"><UnitImg u={u} eager /><figcaption><b>{type} · {label(n)}</b><br />도면의 빨간 점이 있는 곳의 사진</figcaption></figure>
        </div>
        <p className="nx-note">{UNIT_NOTE}</p><p className="nx-note">{PLAN_NOTE}</p>
        <TelCard text="더 보고 싶은 방은 전화로" />
      </div>
    </Shell>
  );
}

export function View() {
  return (
    <Shell>
      <div className="nx nx-w t-end">
        <h1 className="t-h">높이별 주변 전경</h1>
        <div className="t-views">{FLOORS.map((f, n) => <figure key={f}><ViewPic floor={f} side="bridge" eager={n === 0} /><figcaption><b>약 {f}층 높이</b><span>{viewText(f)}</span></figcaption></figure>)}</div>
        <p className="nx-note">{VIEW_NOTE}</p><TelCard text="호실별 조망은 상담 때" />
      </div>
    </Shell>
  );
}

/** 온라인 접수를 닫은 동안 /visit · /register 가 보여 주는 전화 안내 */
export function PhoneOnly({ title }: { title: string }) {
  return (
    <Shell>
      <div className="nx nx-w t-call"><h1 className="t-h">{title}</h1>
        <div className="t-box"><p>전화로 방문예약</p><strong>1666-6799</strong><a className="nx-btn" href={TEL}>전화 걸기</a><p className="nx-note">견본주택은 사전 예약제입니다. 오시기 전에 전화로 예약해 주세요.</p></div>
        <figure className="t-map" style={{ marginTop: 16 }}><img src="/resources/img/sub/contact_map_img_1.v4.jpg" alt="견본주택 약도" loading="lazy" /></figure></div>
    </Shell>
  );
}
