"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Edit3 } from "lucide-react";
import {
  Button,
  Dialog,
  Glass,
  Input,
  Modal,
  Select,
  Spinner,
  Switch,
  Toolbar,
  ToolbarTitle,
} from "glisse";
import { supabase } from "@/lib/supabase";

interface CaseStudy {
  id: string;
  title: string;
  slug: string;
  type: string;
  summary: string;
  accent: string;
  metrics: string[];
  hook: string;
  problem: string;
  exploration: string;
  solution: string;
  results: string[];
  published: boolean;
  created_at: string;
  updated_at: string;
}

export default function AdminPage() {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingCase, setEditingCase] = useState<CaseStudy | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<CaseStudy | null>(null);

  useEffect(() => {
    fetchCaseStudies();
  }, []);

  const fetchCaseStudies = async () => {
    try {
      const { data, error } = await supabase
        .from("case_studies")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setCaseStudies((data || []) as CaseStudy[]);
    } catch (error) {
      console.error("Error fetching case studies:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (formData: Partial<CaseStudy>) => {
    setSaving(true);
    try {
      if (formData.id) {
        const { error } = await supabase
          .from("case_studies")
          .update(formData)
          .eq("id", formData.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("case_studies")
          .insert(formData as Record<string, unknown>);
        if (error) throw error;
      }
      setEditingCase(null);
      setIsCreating(false);
      await fetchCaseStudies();
    } catch (error) {
      console.error("Error saving case study:", error);
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    try {
      const { error } = await supabase
        .from("case_studies")
        .delete()
        .eq("id", pendingDelete.id);
      if (error) throw error;
      setPendingDelete(null);
      await fetchCaseStudies();
    } catch (error) {
      console.error("Error deleting case study:", error);
    }
  };

  if (loading) {
    return (
      <main style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "40vh" }}>
        <Glass
          variant="regular"
          style={{
            borderRadius: 20,
            padding: "24px 32px",
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <Spinner size="md" aria-label="Loading case studies" />
          <span style={{ fontSize: 15, color: "var(--ink-2)" }}>Loading case studies…</span>
        </Glass>
      </main>
    );
  }

  return (
    <main className="admin-shell">
      <Toolbar
        aria-label="Case Studies Admin Controls"
        items={[
          <ToolbarTitle
            key="title"
            title="Case Studies Admin"
            subtitle={`${caseStudies.length} ${caseStudies.length === 1 ? "entry" : "entries"}`}
          />,
          "spacer",
          <Button
            key="new"
            variant="filled"
            icon={<Plus stroke="currentColor" />}
            onClick={() => {
              setEditingCase(null);
              setIsCreating(true);
            }}
          >
            New Case Study
          </Button>,
        ]}
      />

      {caseStudies.length === 0 ? (
        <Glass variant="regular" className="glisse-card-surface" style={{ textAlign: "center" }}>
          <p>No case studies found in Supabase. Create your first entry above.</p>
        </Glass>
      ) : (
        <div className="admin-grid">
          {caseStudies.map((caseStudy) => (
            <Glass
              key={caseStudy.id}
              variant="regular"
              style={{
                borderRadius: 20,
                padding: 24,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 20,
                flexWrap: "wrap",
              }}
            >
              <div style={{ flex: "1 1 320px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, flexWrap: "wrap" }}>
                  <h2 style={{ fontSize: 20 }}>{caseStudy.title}</h2>
                  <Glass
                    variant="clear"
                    tint={caseStudy.published ? "#30d158" : "#ff9f0a"}
                    style={{
                      borderRadius: 999,
                      padding: "3px 10px",
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                  >
                    {caseStudy.published ? "Published" : "Draft"}
                  </Glass>
                </div>
                <p style={{ fontSize: 15, marginBottom: 8 }}>{caseStudy.summary}</p>
                <p style={{ fontSize: 12, color: "var(--muted)" }}>
                  Last updated: {new Date(caseStudy.updated_at).toLocaleDateString()}
                </p>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <Button
                  size="sm"
                  icon={<Edit3 stroke="currentColor" />}
                  onClick={() => {
                    setIsCreating(false);
                    setEditingCase(caseStudy);
                  }}
                >
                  Edit
                </Button>
                <Button
                  size="sm"
                  destructive
                  icon={<Trash2 stroke="currentColor" />}
                  onClick={() => setPendingDelete(caseStudy)}
                >
                  Delete
                </Button>
              </div>
            </Glass>
          ))}
        </div>
      )}

      <CaseStudyModal
        open={isCreating || !!editingCase}
        caseStudy={editingCase}
        saving={saving}
        onSave={handleSave}
        onOpenChange={(open) => {
          if (!open) {
            setIsCreating(false);
            setEditingCase(null);
          }
        }}
      />

      <Dialog
        open={!!pendingDelete}
        onOpenChange={(open) => {
          if (!open) setPendingDelete(null);
        }}
        title={pendingDelete ? `Delete "${pendingDelete.title}"?` : "Delete case study?"}
        description="This action cannot be undone and removes the case study from Supabase."
        actions={
          <>
            <Button onClick={() => setPendingDelete(null)}>Cancel</Button>
            <Button destructive onClick={confirmDelete}>
              Delete
            </Button>
          </>
        }
      />
    </main>
  );
}

function CaseStudyModal({
  open,
  caseStudy,
  saving,
  onSave,
  onOpenChange,
}: {
  open: boolean;
  caseStudy: CaseStudy | null;
  saving: boolean;
  onSave: (data: Partial<CaseStudy>) => void;
  onOpenChange: (open: boolean) => void;
}) {
  const emptyForm: Partial<CaseStudy> = {
    title: "",
    slug: "",
    type: "",
    summary: "",
    accent: "blue",
    metrics: [],
    hook: "",
    problem: "",
    exploration: "",
    solution: "",
    results: [],
    published: false,
  };

  const [formData, setFormData] = useState<Partial<CaseStudy>>(caseStudy || emptyForm);

  useEffect(() => {
    setFormData(
      caseStudy || {
        title: "",
        slug: "",
        type: "",
        summary: "",
        accent: "blue",
        metrics: [],
        hook: "",
        problem: "",
        exploration: "",
        solution: "",
        results: [],
        published: false,
      }
    );
  }, [caseStudy, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (field: keyof CaseStudy, value: string | string[] | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleArrayChange = (field: "metrics" | "results", value: string) => {
    const array = value.split("\n").filter((item) => item.trim());
    handleChange(field, array);
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="md">
      <Modal.Header>
        <Modal.Title>{caseStudy ? "Edit Case Study" : "New Case Study"}</Modal.Title>
        <Modal.Close />
      </Modal.Header>

      <Modal.Body>
        <form id="case-study-admin-form" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="admin-form-grid">
            <div className="formField">
              <label htmlFor="admin-title" className="formLabel">Title</label>
              <Input
                id="admin-title"
                value={formData.title ?? ""}
                onValueChange={(v) => handleChange("title", v)}
                required
              />
            </div>
            <div className="formField">
              <label htmlFor="admin-slug" className="formLabel">Slug</label>
              <Input
                id="admin-slug"
                value={formData.slug ?? ""}
                onValueChange={(v) => handleChange("slug", v)}
                required
              />
            </div>
          </div>

          <div className="admin-form-grid">
            <div className="formField">
              <label htmlFor="admin-type" className="formLabel">Type</label>
              <Input
                id="admin-type"
                value={formData.type ?? ""}
                onValueChange={(v) => handleChange("type", v)}
                required
              />
            </div>
            <div className="formField">
              <label htmlFor="admin-accent" className="formLabel">Accent Color</label>
              <Select
                id="admin-accent"
                value={formData.accent ?? "blue"}
                onValueChange={(v) => handleChange("accent", v)}
                items={[
                  { value: "blue", label: "Blue" },
                  { value: "red", label: "Red" },
                  { value: "green", label: "Green" },
                  { value: "purple", label: "Purple" },
                  { value: "orange", label: "Orange" },
                ]}
              />
            </div>
          </div>

          <div className="formField">
            <label htmlFor="admin-summary" className="formLabel">Summary</label>
            <textarea
              id="admin-summary"
              value={formData.summary ?? ""}
              onChange={(e) => handleChange("summary", e.target.value)}
              className="textarea-glass"
              rows={2}
              required
            />
          </div>

          <div className="formField">
            <label htmlFor="admin-hook" className="formLabel">Hook</label>
            <textarea
              id="admin-hook"
              value={formData.hook ?? ""}
              onChange={(e) => handleChange("hook", e.target.value)}
              className="textarea-glass"
              rows={2}
              required
            />
          </div>

          <div className="formField">
            <label htmlFor="admin-problem" className="formLabel">Problem</label>
            <textarea
              id="admin-problem"
              value={formData.problem ?? ""}
              onChange={(e) => handleChange("problem", e.target.value)}
              className="textarea-glass"
              rows={3}
              required
            />
          </div>

          <div className="formField">
            <label htmlFor="admin-exploration" className="formLabel">Exploration</label>
            <textarea
              id="admin-exploration"
              value={formData.exploration ?? ""}
              onChange={(e) => handleChange("exploration", e.target.value)}
              className="textarea-glass"
              rows={3}
              required
            />
          </div>

          <div className="formField">
            <label htmlFor="admin-solution" className="formLabel">Solution</label>
            <textarea
              id="admin-solution"
              value={formData.solution ?? ""}
              onChange={(e) => handleChange("solution", e.target.value)}
              className="textarea-glass"
              rows={3}
              required
            />
          </div>

          <div className="formField">
            <label htmlFor="admin-metrics" className="formLabel">Metrics (one per line)</label>
            <textarea
              id="admin-metrics"
              value={formData.metrics?.join("\n") || ""}
              onChange={(e) => handleArrayChange("metrics", e.target.value)}
              className="textarea-glass"
              rows={3}
            />
          </div>

          <div className="formField">
            <label htmlFor="admin-results" className="formLabel">Results (one per line)</label>
            <textarea
              id="admin-results"
              value={formData.results?.join("\n") || ""}
              onChange={(e) => handleArrayChange("results", e.target.value)}
              className="textarea-glass"
              rows={3}
            />
          </div>

          <label style={{ display: "inline-flex", alignItems: "center", gap: 10, fontSize: 14, fontWeight: 500 }}>
            <Switch
              checked={!!formData.published}
              onCheckedChange={(checked) => handleChange("published", checked)}
            />
            Published
          </label>
        </form>
      </Modal.Body>

      <Modal.Footer>
        <Modal.Close>Cancel</Modal.Close>
        <Button type="submit" form="case-study-admin-form" variant="filled" loading={saving}>
          Save
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
