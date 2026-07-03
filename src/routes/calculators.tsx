import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "../components/site/SiteLayout";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/calculators")({
  head: () => ({
    meta: [
      { title: "Free Health Calculators — BMI, BMR, TDEE, Water & More | WellMe" },
      {
        name: "description",
        content:
          "Free, evidence-based health calculators: BMI, BMR, TDEE, calorie needs, protein intake, water intake, ideal weight and more.",
      },
      { property: "og:title", content: "Free Health Calculators — WellMe" },
      { property: "og:description", content: "BMI, BMR, TDEE, calorie, protein and water calculators." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/calculators" },
    ],
    links: [{ rel: "canonical", href: "/calculators" }],
  }),
  component: CalculatorsPage,
});

const CALCS = [
  { id: "bmi", name: "BMI Calculator" },
  { id: "bmr", name: "BMR Calculator" },
  { id: "tdee", name: "TDEE Calculator" },
  { id: "calorie", name: "Calorie Calculator" },
  { id: "protein", name: "Protein Calculator" },
  { id: "water", name: "Water Intake Calculator" },
  { id: "ideal", name: "Ideal Weight Calculator" },
] as const;

function CalculatorsPage() {
  return (
    <SiteLayout>
      <section className="border-b bg-gradient-to-br from-emerald-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h1 className="text-3xl md:text-4xl font-bold">Free health calculators</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Evidence-based calculators built on published formulas (Mifflin-St Jeor, WHO BMI cutoffs, etc.).
            For general education — not a substitute for personal medical advice.
          </p>
          <nav className="mt-4 flex flex-wrap gap-2">
            {CALCS.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="rounded-full border bg-background px-3 py-1 text-xs font-medium hover:border-emerald-500 hover:text-emerald-700"
              >
                {c.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-10 space-y-12">
        <BMICalc />
        <BMRCalc />
        <TDEECalc />
        <CalorieCalc />
        <ProteinCalc />
        <WaterCalc />
        <IdealWeightCalc />

        <section className="rounded-xl border bg-muted/30 p-6 text-sm text-muted-foreground">
          <strong className="text-foreground">Disclaimer:</strong> These calculators are for
          informational purposes only and do not constitute medical advice. Consult a qualified
          healthcare professional for personalised guidance.{" "}
          <Link to="/disclaimer" className="text-emerald-700 hover:underline">Read our full disclaimer</Link>.
        </section>
      </div>
    </SiteLayout>
  );
}

function CalcShell({ id, title, description, children }: { id: string; title: string; description: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 rounded-2xl border bg-card p-6 md:p-8">
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="font-medium">{label}</span>
      {children}
    </label>
  );
}

const inputCls = "h-11 rounded-md border px-3 bg-background focus:outline-none focus:ring-2 focus:ring-emerald-500";
const resultCls = "mt-5 rounded-lg bg-emerald-50 border border-emerald-200 p-4 text-emerald-900";

function BMICalc() {
  const [h, setH] = useState("170");
  const [w, setW] = useState("70");
  const bmi = useMemo(() => {
    const hh = Number(h) / 100;
    const ww = Number(w);
    if (!hh || !ww) return null;
    return ww / (hh * hh);
  }, [h, w]);
  const category = bmi == null ? "" : bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal weight" : bmi < 30 ? "Overweight" : "Obese";

  return (
    <CalcShell id="bmi" title="BMI Calculator" description="Body Mass Index based on WHO cutoffs.">
      <div className="grid gap-4 sm:grid-cols-2">
        <Row label="Height (cm)"><input className={inputCls} type="number" value={h} onChange={(e) => setH(e.target.value)} /></Row>
        <Row label="Weight (kg)"><input className={inputCls} type="number" value={w} onChange={(e) => setW(e.target.value)} /></Row>
      </div>
      {bmi != null && (
        <div className={resultCls}>
          <div className="text-2xl font-bold">{bmi.toFixed(1)} kg/m²</div>
          <div className="text-sm">Category: <strong>{category}</strong></div>
        </div>
      )}
    </CalcShell>
  );
}

function bmrMifflin(sex: "male" | "female", w: number, h: number, age: number) {
  return 10 * w + 6.25 * h - 5 * age + (sex === "male" ? 5 : -161);
}

function BMRCalc() {
  const [sex, setSex] = useState<"male" | "female">("male");
  const [h, setH] = useState("170");
  const [w, setW] = useState("70");
  const [age, setAge] = useState("30");
  const bmr = useMemo(() => {
    const hh = Number(h), ww = Number(w), aa = Number(age);
    if (!hh || !ww || !aa) return null;
    return bmrMifflin(sex, ww, hh, aa);
  }, [sex, h, w, age]);

  return (
    <CalcShell id="bmr" title="BMR Calculator" description="Basal Metabolic Rate (Mifflin-St Jeor equation).">
      <div className="grid gap-4 sm:grid-cols-2">
        <Row label="Sex">
          <select className={inputCls} value={sex} onChange={(e) => setSex(e.target.value as "male" | "female")}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </Row>
        <Row label="Age (years)"><input className={inputCls} type="number" value={age} onChange={(e) => setAge(e.target.value)} /></Row>
        <Row label="Height (cm)"><input className={inputCls} type="number" value={h} onChange={(e) => setH(e.target.value)} /></Row>
        <Row label="Weight (kg)"><input className={inputCls} type="number" value={w} onChange={(e) => setW(e.target.value)} /></Row>
      </div>
      {bmr != null && (
        <div className={resultCls}>
          <div className="text-2xl font-bold">{Math.round(bmr)} kcal / day</div>
          <div className="text-sm">Calories your body burns at complete rest.</div>
        </div>
      )}
    </CalcShell>
  );
}

const ACTIVITY = [
  { label: "Sedentary (little/no exercise)", value: 1.2 },
  { label: "Light (1–3 days/week)", value: 1.375 },
  { label: "Moderate (3–5 days/week)", value: 1.55 },
  { label: "Active (6–7 days/week)", value: 1.725 },
  { label: "Very active (physical job)", value: 1.9 },
];

function TDEECalc() {
  const [sex, setSex] = useState<"male" | "female">("male");
  const [h, setH] = useState("170");
  const [w, setW] = useState("70");
  const [age, setAge] = useState("30");
  const [act, setAct] = useState(1.55);
  const tdee = useMemo(() => {
    const hh = Number(h), ww = Number(w), aa = Number(age);
    if (!hh || !ww || !aa) return null;
    return bmrMifflin(sex, ww, hh, aa) * act;
  }, [sex, h, w, age, act]);

  return (
    <CalcShell id="tdee" title="TDEE Calculator" description="Total Daily Energy Expenditure — total calories burned per day.">
      <div className="grid gap-4 sm:grid-cols-2">
        <Row label="Sex">
          <select className={inputCls} value={sex} onChange={(e) => setSex(e.target.value as "male" | "female")}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </Row>
        <Row label="Age"><input className={inputCls} type="number" value={age} onChange={(e) => setAge(e.target.value)} /></Row>
        <Row label="Height (cm)"><input className={inputCls} type="number" value={h} onChange={(e) => setH(e.target.value)} /></Row>
        <Row label="Weight (kg)"><input className={inputCls} type="number" value={w} onChange={(e) => setW(e.target.value)} /></Row>
        <Row label="Activity level">
          <select className={inputCls} value={act} onChange={(e) => setAct(Number(e.target.value))}>
            {ACTIVITY.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
          </select>
        </Row>
      </div>
      {tdee != null && (
        <div className={resultCls}>
          <div className="text-2xl font-bold">{Math.round(tdee)} kcal / day</div>
          <div className="text-sm">To maintain your current weight.</div>
        </div>
      )}
    </CalcShell>
  );
}

function CalorieCalc() {
  const [tdee, setTdee] = useState("2400");
  const [goal, setGoal] = useState<"lose" | "maintain" | "gain">("lose");
  const target = useMemo(() => {
    const t = Number(tdee);
    if (!t) return null;
    if (goal === "lose") return t - 500;
    if (goal === "gain") return t + 300;
    return t;
  }, [tdee, goal]);
  return (
    <CalcShell id="calorie" title="Calorie Calculator" description="Daily calorie target based on your TDEE and goal.">
      <div className="grid gap-4 sm:grid-cols-2">
        <Row label="Your TDEE (kcal/day)"><input className={inputCls} type="number" value={tdee} onChange={(e) => setTdee(e.target.value)} /></Row>
        <Row label="Goal">
          <select className={inputCls} value={goal} onChange={(e) => setGoal(e.target.value as "lose" | "maintain" | "gain")}>
            <option value="lose">Lose weight (~0.5 kg/week)</option>
            <option value="maintain">Maintain weight</option>
            <option value="gain">Lean gain</option>
          </select>
        </Row>
      </div>
      {target != null && (
        <div className={resultCls}>
          <div className="text-2xl font-bold">{Math.round(target)} kcal / day</div>
        </div>
      )}
    </CalcShell>
  );
}

function ProteinCalc() {
  const [w, setW] = useState("70");
  const [level, setLevel] = useState(1.6);
  const protein = useMemo(() => {
    const ww = Number(w);
    if (!ww) return null;
    return ww * level;
  }, [w, level]);
  return (
    <CalcShell id="protein" title="Protein Calculator" description="Daily protein target in grams (per kg body weight).">
      <div className="grid gap-4 sm:grid-cols-2">
        <Row label="Weight (kg)"><input className={inputCls} type="number" value={w} onChange={(e) => setW(e.target.value)} /></Row>
        <Row label="Activity">
          <select className={inputCls} value={level} onChange={(e) => setLevel(Number(e.target.value))}>
            <option value={0.8}>Sedentary (0.8 g/kg)</option>
            <option value={1.2}>Recreational exercise (1.2 g/kg)</option>
            <option value={1.6}>Strength training (1.6 g/kg)</option>
            <option value={2.0}>Cutting / athlete (2.0 g/kg)</option>
          </select>
        </Row>
      </div>
      {protein != null && (
        <div className={resultCls}>
          <div className="text-2xl font-bold">{Math.round(protein)} g protein / day</div>
        </div>
      )}
    </CalcShell>
  );
}

function WaterCalc() {
  const [w, setW] = useState("70");
  const water = useMemo(() => {
    const ww = Number(w);
    if (!ww) return null;
    return ww * 35;
  }, [w]);
  return (
    <CalcShell id="water" title="Water Intake Calculator" description="Approximate daily water need (35 ml per kg body weight).">
      <div className="grid gap-4 sm:grid-cols-2">
        <Row label="Weight (kg)"><input className={inputCls} type="number" value={w} onChange={(e) => setW(e.target.value)} /></Row>
      </div>
      {water != null && (
        <div className={resultCls}>
          <div className="text-2xl font-bold">{(water / 1000).toFixed(1)} L / day</div>
          <div className="text-sm">≈ {Math.round(water)} ml — increase in hot climates or during exercise.</div>
        </div>
      )}
    </CalcShell>
  );
}

function IdealWeightCalc() {
  const [h, setH] = useState("170");
  const [sex, setSex] = useState<"male" | "female">("male");
  // Devine formula
  const ideal = useMemo(() => {
    const hh = Number(h);
    if (!hh) return null;
    const inches = hh / 2.54;
    const over5ft = Math.max(0, inches - 60);
    return sex === "male" ? 50 + 2.3 * over5ft : 45.5 + 2.3 * over5ft;
  }, [h, sex]);
  return (
    <CalcShell id="ideal" title="Ideal Weight Calculator" description="Devine formula for a healthy reference weight.">
      <div className="grid gap-4 sm:grid-cols-2">
        <Row label="Height (cm)"><input className={inputCls} type="number" value={h} onChange={(e) => setH(e.target.value)} /></Row>
        <Row label="Sex">
          <select className={inputCls} value={sex} onChange={(e) => setSex(e.target.value as "male" | "female")}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </Row>
      </div>
      {ideal != null && (
        <div className={resultCls}>
          <div className="text-2xl font-bold">{ideal.toFixed(1)} kg</div>
          <div className="text-sm">Reference weight — individual healthy range varies.</div>
        </div>
      )}
    </CalcShell>
  );
}
