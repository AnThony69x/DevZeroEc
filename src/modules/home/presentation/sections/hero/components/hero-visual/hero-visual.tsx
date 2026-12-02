"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { DemoChart } from "../demo-chart";
import { DemoList } from "../demo-list";
import { DemoPhone } from "../demo-phone";
import { DemoSidebar } from "../demo-sidebar";
import { DEMO_MAX_NOTES } from "./hero-visual.constants";
import {
  DEMO_NOTES,
  DEMO_SLOTS,
  DEMO_VIEWS,
  type DemoNote,
  type DemoViewId,
} from "./hero-visual.data";
import { useHeroMotion } from "./use-hero-motion";

/**
 * Maqueta interactiva de un panel web y una app móvil. Es una DEMOSTRACIÓN con datos ficticios
 * (así lo dice su pie): no muestra métricas ni clientes reales.
 */
export function HeroVisual() {
  const t = useTranslations("Hero");
  const demo = useTranslations("Hero.demo");
  const [viewId, setViewId] = useState<DemoViewId>("overview");
  const [row, setRow] = useState(0);
  const [notes, setNotes] = useState<DemoNote[]>([{ id: 0, kind: "order" }]);
  const { root, tilt } = useHeroMotion(viewId, notes[0].id);
  const view = DEMO_VIEWS.find((item) => item.id === viewId) ?? DEMO_VIEWS[0];

  const selectView = (id: DemoViewId) => {
    setViewId(id);
    setRow(0);
  };
  const addNote = () =>
    setNotes((current) => {
      const id = current[0].id + 1;
      return [
        { id, kind: DEMO_NOTES[id % DEMO_NOTES.length] },
        ...current,
      ].slice(0, DEMO_MAX_NOTES);
    });

  return (
    <div
      ref={root}
      data-entrance="pending"
      role="group"
      aria-label={demo("label")}
      className="relative mx-auto mt-16 max-w-5xl text-left sm:mt-20"
    >
      <div data-part="window">
        <div
          ref={tilt}
          className="border-border bg-surface overflow-hidden rounded-2xl border shadow-2xl shadow-black/10"
        >
          <div
            aria-hidden
            className="border-border flex items-center gap-1.5 border-b px-4 py-3"
          >
            <span className="bg-foreground/15 size-2.5 rounded-full" />
            <span className="bg-foreground/15 size-2.5 rounded-full" />
            <span className="bg-foreground/15 size-2.5 rounded-full" />
            <span className="bg-elevated mx-auto h-5 w-1/3 rounded-md" />
          </div>
          <div className="flex flex-col md:flex-row">
            <DemoSidebar active={viewId} onSelect={selectView} />
            <div className="min-w-0 flex-1 space-y-4 p-4 sm:p-6 lg:pr-52 lg:pb-8 xl:pr-44">
              <p className="text-foreground text-sm font-semibold">
                {demo(`views.${view.id}.name`)}
              </p>
              <dl className="grid grid-cols-3 gap-2 sm:gap-4">
                {DEMO_SLOTS.map((slot, index) => (
                  <div
                    key={slot}
                    data-part="card"
                    className="border-border bg-background rounded-xl border p-3 sm:p-4"
                  >
                    <dt className="text-muted truncate text-xs">
                      {demo(`views.${view.id}.cards.${slot}`)}
                    </dt>
                    <dd className="font-display text-foreground mt-1 text-xl font-semibold sm:text-2xl">
                      {view.cards[index]}
                    </dd>
                  </div>
                ))}
              </dl>
              <DemoChart key={view.id} values={view.bars} />
              <DemoList
                rows={DEMO_SLOTS.map((slot, index) => ({
                  label: demo(`views.${view.id}.rows.${slot}`),
                  value: view.rows[index],
                }))}
                active={row}
                onSelect={setRow}
              />
            </div>
          </div>
        </div>
      </div>
      <div
        data-part="phone"
        className="mx-auto mt-6 w-full max-w-60 lg:absolute lg:-right-4 lg:-bottom-12 lg:mt-0 lg:w-52 xl:-right-14"
      >
        <DemoPhone notes={notes} onNotify={addNote} />
      </div>
      <p className="text-muted mt-6 text-center text-xs lg:mt-20">
        {demo("caption")}
      </p>
      <p className="text-muted mt-3 text-center font-mono text-xs tracking-widest uppercase">
        {t("disciplines")}
      </p>
    </div>
  );
}
