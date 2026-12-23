import { Button, Card, PageTitle, Progress } from "@/components/pageComponets/Ui.component";
import { useMemo, useRef, useState, type ChangeEvent, } from "react";

type Company = {
    name: string;
    tagline: string;
    industry: string;
    size: string;
    founded: string;
    website: string;
    location: string;
    email: string;
    about: string;
    tags: string[];
    logo: string | null;
    cover: string | null;
};

const empty: Company = {
    name: "Acme Inc", tagline: "Building tools people love", industry: "Technology", size: "51-200", founded: "2018",
    website: "https://acme.com", location: "Kolkata, India", email: "careers@acme.com",
    about: "We are a product company focused on simple, reliable software. Our team works remotely across India.",
    tags: ["Remote friendly", "Health insurance", "Learning budget"], logo: null, cover: null,
};

const industries = ["Technology", "Finance", "Healthcare", "Education", "E-commerce", "Manufacturing", "Other"];
const sizes = ["1-10", "11-50", "51-200", "201-500", "500+"];
const base = "w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white outline-none focus:border-emerald-500";

const Field = ({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) => (
    <label className="block text-sm"><span className="mb-1 block text-zinc-400">{label}</span>{children}
        {hint && <span className="mt-1 block text-xs text-zinc-500">{hint}</span>}</label>
);

export default function CompanyProfile() {
    const [saved, setSaved] = useState<Company>(empty);
    const [form, setForm] = useState<Company>(empty);
    const [tag, setTag] = useState("");
    const [toast, setToast] = useState(false);
    const [logoFile, setLogoFile] = useState<File | null>(null);   // send these in FormData
    const [coverFile, setCoverFile] = useState<File | null>(null);
    const logoRef = useRef<HTMLInputElement>(null);
    const coverRef = useRef<HTMLInputElement>(null);

    const set = (k: keyof Company) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
        setForm({ ...form, [k]: e.target.value });

    const pick = (kind: "logo" | "cover") => (e: ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0];
        if (!f) return;
        setForm({ ...form, [kind]: URL.createObjectURL(f) });
        kind === "logo" ? setLogoFile(f) : setCoverFile(f);
    };

    const addTag = () => {
        const t = tag.trim();
        if (t && !form.tags.includes(t)) setForm({ ...form, tags: [...form.tags, t] });
        setTag("");
    };

    const dirty = useMemo(() => JSON.stringify(form) !== JSON.stringify(saved), [form, saved]);
    const completeness = useMemo(() => {
        const checks = [form.name, form.tagline, form.industry, form.size, form.founded, form.website, form.location, form.email, form.about.length > 40, form.tags.length > 0, form.logo, form.cover];
        return Math.round((checks.filter(Boolean).length / checks.length) * 100);
    }, [form]);

    const save = () => {
        // TODO: call your mutation here (PATCH /api/company), send logoFile / coverFile in FormData
        setSaved(form);
        setToast(true);
        setTimeout(() => setToast(false), 2500);
    };

    return (<>
        <PageTitle title="Company Profile" sub="This is how candidates see your company"
            action={
                <div className="flex items-center gap-3">
                    {dirty && <span className="text-xs text-amber-400">● Unsaved changes</span>}
                    <button onClick={() => setForm(saved)} disabled={!dirty} className="rounded-lg border border-zinc-700 px-4 py-2 text-sm hover:bg-zinc-800 disabled:opacity-40">Discard</button>
                    <button onClick={save} disabled={!dirty} className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-500 disabled:opacity-40">Save changes</button>
                </div>
            } />

        {toast && <div className="fixed right-6 top-20 z-20 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-4 py-2 text-sm text-emerald-300">Company profile saved</div>}

        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
            {/* ---------- form ---------- */}
            <div className="space-y-6">
                <Card>
                    <h3 className="mb-4 font-medium text-white">Branding</h3>
                    <div className="flex flex-wrap items-center gap-5">
                        <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border border-dashed border-zinc-600 bg-zinc-950 text-xs text-zinc-500">
                            {form.logo ? <img src={form.logo} alt="logo" className="h-full w-full object-cover" /> : "Logo"}
                        </div>
                        <div className="flex gap-2">
                            <Button variant="ghost"><span onClick={() => logoRef.current?.click()}>Upload logo</span></Button>
                            <Button variant="ghost"><span onClick={() => coverRef.current?.click()}>Upload cover</span></Button>
                        </div>
                        <input ref={logoRef} type="file" accept="image/*" hidden onChange={pick("logo")} />
                        <input ref={coverRef} type="file" accept="image/*" hidden onChange={pick("cover")} />
                    </div>
                    <p className="mt-3 text-xs text-zinc-500">PNG or JPG, logo 400×400 recommended, cover 1200×300.</p>
                </Card>

                <Card className="grid gap-4 sm:grid-cols-2">
                    <h3 className="font-medium text-white sm:col-span-2">Basic information</h3>
                    <Field label="Company name"><input className={base} value={form.name} onChange={set("name")} /></Field>
                    <Field label="Tagline"><input className={base} value={form.tagline} onChange={set("tagline")} maxLength={70} /></Field>
                    <Field label="Industry"><select className={base} value={form.industry} onChange={set("industry")}>{industries.map((i) => <option key={i}>{i}</option>)}</select></Field>
                    <Field label="Company size"><select className={base} value={form.size} onChange={set("size")}>{sizes.map((s) => <option key={s}>{s}</option>)}</select></Field>
                    <Field label="Founded"><input className={base} value={form.founded} onChange={set("founded")} inputMode="numeric" maxLength={4} /></Field>
                    <Field label="Location"><input className={base} value={form.location} onChange={set("location")} /></Field>
                    <Field label="Website"><input className={base} value={form.website} onChange={set("website")} /></Field>
                    <Field label="Hiring email"><input className={base} type="email" value={form.email} onChange={set("email")} /></Field>
                </Card>

                <Card className="space-y-4">
                    <h3 className="font-medium text-white">About</h3>
                    <Field label="Company description" hint={`${form.about.length}/600 characters`}>
                        <textarea rows={5} maxLength={600} className={base} value={form.about} onChange={set("about")} />
                    </Field>
                    <Field label="Perks and culture tags" hint="Press Enter to add">
                        <div className="flex flex-wrap gap-2 rounded-lg border border-zinc-700 bg-zinc-950 p-2">
                            {form.tags.map((t) => (
                                <span key={t} className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-xs text-emerald-300">
                                    {t}<button onClick={() => setForm({ ...form, tags: form.tags.filter((x) => x !== t) })} className="text-emerald-400 hover:text-white">×</button>
                                </span>
                            ))}
                            <input value={tag} onChange={(e) => setTag(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                                placeholder="Add a tag" className=" min-w-30 flex-1 bg-transparent px-1 text-sm outline-none" />
                        </div>
                    </Field>
                </Card>
            </div>

            {/* ---------- sidebar ---------- */}
            <div className="space-y-6">
                <Card>
                    <div className="mb-2 flex justify-between text-sm"><span className="font-medium text-white">Profile completeness</span><span className="text-emerald-400">{completeness}%</span></div>
                    <Progress value={completeness} />
                    <p className="mt-2 text-xs text-zinc-500">{completeness < 100 ? "Add a logo, cover and a longer description to reach 100%." : "Your profile is complete."}</p>
                </Card>

                <div className="lg:sticky lg:top-20">
                    <p className="mb-2 text-xs uppercase tracking-wide text-zinc-500">Live preview</p>
                    <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
                        <div className="h-24 bg-linear-to-r from-emerald-700 via-teal-600 to-sky-700 bg-cover bg-center" style={form.cover ? { backgroundImage: `url(${form.cover})` } : undefined} />
                        <div className="px-5 pb-5">
                            <div className="-mt-8 flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border-4 border-zinc-900 bg-white text-lg font-bold text-emerald-700">
                                {form.logo ? <img src={form.logo} alt="" className="h-full w-full object-cover" /> : (form.name[0] ?? "A")}
                            </div>
                            <h3 className="mt-3 text-lg font-semibold text-white">{form.name || "Company name"}</h3>
                            <p className="text-sm text-zinc-400">{form.tagline || "Your tagline"}</p>
                            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-500">
                                <span>{form.industry}</span><span>{form.size} employees</span><span>Since {form.founded}</span><span>{form.location}</span>
                            </div>
                            <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-zinc-400">{form.about}</p>
                            <div className="mt-4 flex flex-wrap gap-2">{form.tags.map((t) => <span key={t} className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-300">{t}</span>)}</div>
                            <div className="mt-5 flex items-center justify-between border-t border-zinc-800 pt-4 text-sm">
                                <a className="text-emerald-500">{form.website.replace(/^https?:\/\//, "")}</a><span className="text-zinc-500">6 open jobs</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>);
}