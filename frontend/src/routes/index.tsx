import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Camera, Image as ImageIcon, Images, Brain, Zap, ShieldCheck, ArrowRight, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-ai.jpg";
import { KpiGrid } from "@/components/metrics/KpiGrid";
import { PerformanceBarChart } from "@/components/charts/PerformanceBarChart";
import { CategoryPieChart } from "@/components/charts/CategoryPieChart";
import { TrendLineChart } from "@/components/charts/TrendLineChart";
import { ClassificationTable } from "@/components/metrics/ClassificationTable";
import { ProgressBar } from "@/components/metrics/ProgressBar";
import { SectionHeader } from "@/components/common/SectionHeader";
import { METRICS } from "@/lib/metrics";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NeuroFace AI — Face Identity Recognition" },
      { name: "description", content: "Identify the closest matching subject using FaceNet VGGFace2 embeddings and an SVM trained on 130 identities." },
      { property: "og:title", content: "NeuroFace AI — Face Identity Recognition" },
      { property: "og:description", content: "Face identity classification for 130 known subjects." },
    ],
  }),
  component: Index,
});

const features = [
  { icon: Camera, title: "Live Camera Identity", desc: "Capture a webcam image and find its closest known subject identity." },
  { icon: ImageIcon, title: "Single Image Identity", desc: "Upload one face and receive the predicted subject, confidence, and top matches." },
  { icon: Images, title: "Multiple Image Identity", desc: "Batch-process face images and export the subject predictions." },
  { icon: Brain, title: "FaceNet VGGFace2 + SVM", desc: "MTCNN face alignment, 512-dimensional FaceNet embeddings, scaling, and SVM classification." },
  { icon: Zap, title: "Local Inference", desc: "Run the embedding network locally on CPU or CUDA when available." },
  { icon: ShieldCheck, title: "130 Known Identities", desc: "Predicts among the subject labels present in the trained identity model." },
];

const workflow = ["Face Detection", "Face Alignment", "Preprocessing", "Feature Extraction", "Classification", "Prediction"];

function Index() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-primary-glow" /> Deep Learning · MTCNN · CNN · SVM
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Face <span className="text-gradient">Identity Recognition</span> powered by AI
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              Identify the closest matching subject from 130 known identities using the trained FaceNet VGGFace2 and SVM pipeline.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/live" className="inline-flex items-center gap-2 rounded-md bg-gradient-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]">
                Start Prediction <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/analytics" className="inline-flex items-center gap-2 rounded-md border border-border bg-muted/40 px-5 py-3 text-sm font-medium hover:bg-muted">
                View Analytics
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-4 gap-3 text-center">
              {[{l:"Test Accuracy",v:"97.85%"},{l:"Training Images",v:"7.2K"},{l:"Identities",v:"130"},{l:"Test Images",v:"1.4K"}].map((s) => (
                <div key={s.l} className="glass-card rounded-xl p-3">
                  <div className="text-xl font-bold text-gradient">{s.v}</div>
                  <div className="text-[11px] text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="relative">
            <div className="absolute -inset-6 rounded-3xl bg-gradient-hero opacity-30 blur-3xl" />
            <div className="glass-card relative overflow-hidden rounded-3xl">
              <img src={heroImg} alt="AI face recognition" className="h-full w-full object-cover" width={1536} height={1024} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* KPI */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <KpiGrid />
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Capabilities" title="Face identity prediction" description="An identity pipeline from face detection and alignment to embeddings and SVM classification." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="glass-card group min-w-0 rounded-2xl p-6 transition-transform hover:-translate-y-1">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 break-words text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 break-words text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Workflow */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Workflow" title="From raw frame to confident prediction" />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {workflow.map((step, i) => (
            <motion.div key={step} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="glass-card rounded-xl p-4 text-center">
              <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-gradient-primary text-xs font-bold text-primary-foreground">{i + 1}</div>
              <div className="mt-2 text-sm font-medium">{step}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Performance dashboard */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Performance" title="Model analytics at a glance" />
        <div className="mt-10 grid min-w-0 gap-6 lg:grid-cols-2">
          <div className="glass-card min-w-0 rounded-2xl p-6">
            <h3 className="mb-4 text-lg font-semibold">Performance Comparison</h3>
            <PerformanceBarChart />
          </div>
          <div className="glass-card min-w-0 rounded-2xl p-6">
            <h3 className="mb-4 text-lg font-semibold">Test Identity Distribution</h3>
            <CategoryPieChart />
          </div>
          <div className="glass-card min-w-0 rounded-2xl p-6">
            <h3 className="mb-4 text-lg font-semibold">Prediction Trends</h3>
            <TrendLineChart />
          </div>
          <div className="glass-card min-w-0 rounded-2xl p-6">
            <h3 className="mb-4 text-lg font-semibold">Overall Metrics</h3>
            <div className="space-y-4">
              <ProgressBar label="Accuracy" value={METRICS.accuracy} />
              <ProgressBar label="Precision" value={METRICS.precision} />
              <ProgressBar label="Recall" value={METRICS.recall} />
              <ProgressBar label="F1 Score" value={METRICS.f1} />
            </div>
          </div>
        </div>
      </section>

      {/* Classification report */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Report" title="Identity Classification Report" description="Per-subject precision, recall, F1 and support from the notebook's 1,443-image test split." />
        <div className="mt-10"><ClassificationTable /></div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="glass-card min-w-0 rounded-2xl p-5"><p className="break-words text-sm text-muted-foreground">The saved classifier predicts <span className="font-semibold text-foreground">130 subject identities</span>.</p></div>
          <div className="glass-card min-w-0 rounded-2xl p-5"><p className="break-words text-sm text-muted-foreground">The training notebook reports <span className="font-semibold text-foreground">7,215 training images</span> and 1,443 test images.</p></div>
          <div className="glass-card min-w-0 rounded-2xl p-5"><p className="break-words text-sm text-muted-foreground">Reported test accuracy is <span className="font-semibold text-foreground">97.85%</span>; the split was by image, not by identity.</p></div>
        </div>
      </section>
    </div>
  );
}
