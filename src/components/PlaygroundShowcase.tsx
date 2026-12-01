"use client";

import { useState } from "react";
import { Plus, Sparkles, Trash2 } from "lucide-react";
import {
  Button,
  Checkbox,
  Combobox,
  ContextMenu,
  Dialog,
  Glass,
  Input,
  Menu,
  Modal,
  Progress,
  RadioGroup,
  SearchField,
  SegmentedControl,
  Select,
  Sheet,
  Slider,
  Spinner,
  Stepper,
  Switch,
} from "glisse";

export default function PlaygroundShowcase() {
  const [darkGlass, setDarkGlass] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [density, setDensity] = useState("comfortable");
  const [material, setMaterial] = useState("regular");
  const [framework, setFramework] = useState("next");
  const [city, setCity] = useState<string | null>("Kyiv");
  const [blurLevel, setBlurLevel] = useState(65);
  const [gridColumns, setGridColumns] = useState(12);
  const [emailInput, setEmailInput] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [saving, setSaving] = useState(false);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [contextStatus, setContextStatus] = useState("Right-click the glass surface below");

  const handleFakeSave = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 1200);
  };

  return (
    <div className="playground-grid">
      <Glass variant="regular" style={{ borderRadius: 24, padding: 32 }}>
        <h2 className="section-title">Component Primitives</h2>
        <p className="section-description">
          Core UI building blocks rendered with Glisse Liquid Glass surfaces, optical lenses, and native accessibility.
        </p>

        <div className="component-showcase">
          <div className="component-group">
            <h3 className="component-group-title">Buttons</h3>
            <div className="button-row" style={{ alignItems: "center" }}>
              <Button variant="filled" loading={saving} onClick={handleFakeSave}>
                Primary Action
              </Button>
              <Button>Secondary Action</Button>
              <Button destructive icon={<Trash2 stroke="currentColor" />}>
                Destructive
              </Button>
              <Button icon={<Plus stroke="currentColor" />} aria-label="Add item" />
              <Menu
                aria-label="More actions"
                items={[
                  { label: "Duplicate", onSelect: () => setContextStatus("Duplicated from Menu") },
                  { label: "Open Modal", onSelect: () => setModalOpen(true) },
                  "separator",
                  { label: "Reset", destructive: true, onSelect: () => setBlurLevel(65) },
                ]}
              />
            </div>
          </div>

          <div className="component-group">
            <h3 className="component-group-title">Cards &amp; Lenses</h3>
            <div className="card-row">
              <Glass variant="regular" style={{ borderRadius: 20, padding: 24 }}>
                <h4 className="card-title">Regular Glass Surface</h4>
                <p className="card-text">
                  Frosted Liquid Glass surface that keeps body copy legible over rich backdrops.
                </p>
              </Glass>
              <Glass
                variant="clear"
                interactive
                tint="#2997ff"
                style={{ borderRadius: 20, padding: 24, cursor: "pointer" }}
              >
                <h4 className="card-title">Interactive Clear Lens</h4>
                <p className="card-text">
                  Clear refracting glass that reacts to pointer press and drag with spring physics.
                </p>
              </Glass>
            </div>
          </div>

          <div className="component-group">
            <h3 className="component-group-title">Selection Controls</h3>
            <div style={{ display: "grid", gap: 16 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center" }}>
                <label style={{ display: "inline-flex", alignItems: "center", gap: 10, fontSize: 14, color: "var(--ink)" }}>
                  <Switch checked={darkGlass} onCheckedChange={setDarkGlass} />
                  Specular Highlights
                </label>
                <label style={{ display: "inline-flex", alignItems: "center", gap: 10, fontSize: 14, color: "var(--ink)" }}>
                  <Checkbox checked={notifications} onCheckedChange={setNotifications} />
                  Live Refraction
                </label>
                <SegmentedControl
                  aria-label="Density"
                  value={density}
                  onValueChange={setDensity}
                  items={[
                    { value: "compact", label: "Compact" },
                    { value: "comfortable", label: "Comfortable" },
                    { value: "spacious", label: "Spacious" },
                  ]}
                />
              </div>

              <div className="input-row" style={{ alignItems: "start" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <span className="label">Glass Variant</span>
                  <RadioGroup
                    aria-label="Glass Variant"
                    value={material}
                    onValueChange={setMaterial}
                    orientation="horizontal"
                    items={[
                      { value: "regular", label: "Regular" },
                      { value: "clear", label: "Clear" },
                    ]}
                  />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <span className="label">Target Stack</span>
                  <Select
                    aria-label="Target Stack"
                    value={framework}
                    onValueChange={setFramework}
                    items={[
                      { value: "next", label: "Next.js 15" },
                      { value: "react", label: "React 19" },
                      { value: "swiftui", label: "SwiftUI" },
                    ]}
                  />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <span className="label">Studio City</span>
                  <Combobox
                    aria-label="Studio City"
                    value={city}
                    onValueChange={setCity}
                    items={[
                      { value: "Kyiv" },
                      { value: "Lviv" },
                      { value: "London" },
                      { value: "San Francisco" },
                    ]}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="component-group">
            <h3 className="component-group-title">Input Fields &amp; Numbers</h3>
            <div className="input-row">
              <Input
                aria-label="Email address"
                type="email"
                value={emailInput}
                onValueChange={setEmailInput}
                placeholder="Enter your email..."
                clearable
              />
              <SearchField
                aria-label="Search components"
                value={searchInput}
                onValueChange={setSearchInput}
                placeholder="Search components..."
              />
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center", marginTop: 8 }}>
              <div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                  <span style={{ color: "var(--ink-2)" }}>Refraction Intensity</span>
                  <span style={{ fontFamily: "var(--mono)", color: "var(--muted)" }}>{blurLevel}%</span>
                </div>
                <Slider
                  aria-label="Refraction Intensity"
                  value={blurLevel}
                  onValueChange={setBlurLevel}
                  min={0}
                  max={100}
                />
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 13, color: "var(--ink-2)" }}>Grid Columns: {gridColumns}</span>
                <Stepper
                  aria-label="Grid Columns"
                  value={gridColumns}
                  onValueChange={setGridColumns}
                  min={4}
                  max={16}
                  step={2}
                />
              </div>
            </div>
          </div>

          <div className="component-group">
            <h3 className="component-group-title">Progress, Overlays &amp; Context Menu</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
              <Progress aria-label="Intensity progress" value={blurLevel} max={100} />
              <Spinner size="md" aria-label="Active indicator" />
            </div>

            <div className="button-row" style={{ marginTop: 8 }}>
              <Button onClick={() => setDialogOpen(true)}>Open Dialog</Button>
              <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
              <Button variant="filled" icon={<Sparkles stroke="currentColor" />} onClick={() => setSheetOpen(true)}>
                Open Sheet
              </Button>
            </div>

            <ContextMenu
              aria-label="Canvas context menu"
              items={[
                { label: "Inspect Tokens", onSelect: () => setContextStatus("Inspecting tokens") },
                { label: "Open Sheet", onSelect: () => setSheetOpen(true) },
                "separator",
                { label: "Clear Selection", destructive: true, onSelect: () => setContextStatus("Selection cleared") },
              ]}
            >
              <Glass
                variant="regular"
                style={{
                  borderRadius: 16,
                  padding: "16px 20px",
                  fontSize: 13,
                  color: "var(--ink-2)",
                  cursor: "context-menu",
                }}
              >
                {contextStatus}
              </Glass>
            </ContextMenu>
          </div>
        </div>
      </Glass>

      <Glass variant="regular" style={{ borderRadius: 24, padding: 32 }}>
        <h2 className="section-title">Motion &amp; Micro-interactions</h2>
        <p className="section-description">
          Spring-driven Liquid Glass physics and Apple-standard easing curves for responsive, natural motion.
        </p>

        <div className="motion-showcase">
          <Glass variant="regular" style={{ borderRadius: 16, padding: 20 }}>
            <h3 className="motion-demo-title">Interactive Press &amp; Drag Physics</h3>
            <div className="motion-elements">
              <Button>Hover &amp; Press</Button>
              <Button icon={<Plus stroke="currentColor" />} aria-label="Add token" />
            </div>
          </Glass>

          <Glass variant="regular" style={{ borderRadius: 16, padding: 20 }}>
            <h3 className="motion-demo-title">Transition Curves</h3>
            <div className="curve-info">
              <code className="curve-value">cubic-bezier(0.16, 1, 0.3, 1)</code>
              <p className="curve-description">
                Apple&apos;s standard easing function paired with Glisse&apos;s spring glass physics.
              </p>
            </div>
          </Glass>
        </div>
      </Glass>

      <Dialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title="Reset playground state?"
        description="This restores default slider, stepper, and toggle values."
        actions={
          <>
            <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button
              destructive
              onClick={() => {
                setBlurLevel(65);
                setGridColumns(12);
                setDarkGlass(true);
                setDialogOpen(false);
              }}
            >
              Reset
            </Button>
          </>
        }
      />

      <Modal open={modalOpen} onOpenChange={setModalOpen} size="sm">
        <Modal.Header>
          <Modal.Title>Glass Surface Config</Modal.Title>
          <Modal.Close />
        </Modal.Header>
        <Modal.Body>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Input aria-label="Preset name" defaultValue="Portfolio Liquid Glass" />
            <Select
              aria-label="Material"
              value={material}
              onValueChange={setMaterial}
              items={[
                { value: "regular", label: "Regular Frost" },
                { value: "clear", label: "Clear Lens" },
              ]}
            />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Modal.Close>Cancel</Modal.Close>
          <Button variant="filled" onClick={() => setModalOpen(false)}>
            Apply
          </Button>
        </Modal.Footer>
      </Modal>

      <Sheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        title="Liquid Glass Inspector"
        closeButton
        action={
          <Button variant="filled" onClick={() => setSheetOpen(false)}>
            Done
          </Button>
        }
        snapPoints={[0.45, 0.85]}
      >
        <div style={{ padding: "12px 20px 28px", display: "flex", flexDirection: "column", gap: 16 }}>
          <p style={{ fontSize: 15 }}>
            Drag this sheet between snap points or swipe down to dismiss.
          </p>
          <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 14 }}>
            Specular Highlights
            <Switch checked={darkGlass} onCheckedChange={setDarkGlass} />
          </label>
          <Slider
            aria-label="Sheet refraction"
            value={blurLevel}
            onValueChange={setBlurLevel}
          />
        </div>
      </Sheet>
    </div>
  );
}
