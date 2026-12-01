"use client";

import { useState } from "react";
import { Button, Glass, Input, SegmentedControl } from "glisse";

interface Token {
  name: string;
  value: string;
  category: "color" | "border-radius" | "glisse";
}

const designTokens: Token[] = [
  { name: "--accent", value: "#2997ff", category: "color" },
  { name: "--lg-fill", value: "#2997ff", category: "glisse" },
  { name: "--lg-on", value: "#30d158", category: "glisse" },
  { name: "--lg-blur", value: "3px", category: "glisse" },
  { name: "--lg-glass-dispersion", value: "0.7", category: "glisse" },
  { name: "--radius-sm", value: "10px", category: "border-radius" },
  { name: "--radius", value: "16px", category: "border-radius" },
  { name: "--radius-lg", value: "24px", category: "border-radius" },
];

export default function DesignTokenSandbox() {
  const [selectedToken, setSelectedToken] = useState<Token>(designTokens[0]);
  const [customValue, setCustomValue] = useState(selectedToken.value);
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const filteredTokens =
    categoryFilter === "all"
      ? designTokens
      : designTokens.filter((t) => t.category === categoryFilter);

  const handleTokenChange = (token: Token) => {
    setSelectedToken(token);
    setCustomValue(token.value);
  };

  const applyToken = () => {
    if (typeof document !== "undefined") {
      document.documentElement.style.setProperty(selectedToken.name, customValue);
    }
  };

  const resetToken = () => {
    setCustomValue(selectedToken.value);
    if (typeof document !== "undefined") {
      document.documentElement.style.removeProperty(selectedToken.name);
    }
  };

  return (
    <Glass variant="regular" style={{ borderRadius: 24, padding: 24 }}>
      <div
        className="token-sandbox"
        style={{
          background: "transparent",
          border: "none",
          padding: 0,
          backdropFilter: "none",
        }}
      >
        <div className="token-sidebar">
          <h2 className="token-sidebar-title">Design Tokens</h2>
          <SegmentedControl
            aria-label="Filter token category"
            size="sm"
            value={categoryFilter}
            onValueChange={setCategoryFilter}
            items={[
              { value: "all", label: "All" },
              { value: "glisse", label: "Glisse" },
              { value: "color", label: "Color" },
            ]}
          />
          <div className="token-list" style={{ gap: 6, marginTop: 4 }}>
            {filteredTokens.map((token) => {
              const isActive = selectedToken.name === token.name;
              return (
                <Glass
                  key={token.name}
                  interactive
                  variant={isActive ? "clear" : "regular"}
                  tint={isActive ? "#2997ff" : undefined}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleTokenChange(token)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleTokenChange(token);
                    }
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "9px 12px",
                    borderRadius: 12,
                    cursor: "pointer",
                  }}
                >
                  <span className="token-name">{token.name}</span>
                  <span
                    className="token-preview"
                    style={{
                      background:
                        token.category === "color" || token.name.includes("fill") || token.name.includes("on")
                          ? token.value
                          : "transparent",
                      border:
                        token.category === "border-radius"
                          ? "1px solid var(--border-strong)"
                          : "none",
                      borderRadius:
                        token.category === "border-radius" ? token.value : "4px",
                    }}
                  />
                </Glass>
              );
            })}
          </div>
        </div>

        <div className="token-editor">
          <div className="token-header">
            <h3 className="token-title">{selectedToken.name}</h3>
            <Glass
              variant="clear"
              tint="#2997ff"
              style={{
                borderRadius: 999,
                padding: "4px 10px",
                fontSize: 11,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              {selectedToken.category}
            </Glass>
          </div>

          <div className="token-value-display">
            <span className="token-label">Default Value:</span>
            <code className="token-value">{selectedToken.value}</code>
          </div>

          <div className="token-controls">
            <div className="token-input-group">
              <label htmlFor="token-input" className="token-input-label">
                Custom Value
              </label>
              <Input
                id="token-input"
                value={customValue}
                onValueChange={setCustomValue}
                placeholder="Enter custom value..."
                clearable
              />
            </div>

            <div className="token-actions">
              <Button variant="filled" size="sm" onClick={applyToken}>
                Apply Token
              </Button>
              <Button size="sm" onClick={resetToken}>
                Reset
              </Button>
            </div>
          </div>

          <div className="token-preview-area">
            <span className="token-preview-label">Live Preview</span>
            <Glass
              variant="regular"
              tint={
                selectedToken.category === "color" ||
                selectedToken.name === "--lg-fill" ||
                selectedToken.name === "--lg-on"
                  ? customValue
                  : undefined
              }
              style={{
                padding: 24,
                minHeight: 84,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius:
                  selectedToken.category === "border-radius" ? customValue : 16,
              }}
            >
              <span className="token-preview-text">
                {selectedToken.name} = {customValue}
              </span>
            </Glass>
          </div>
        </div>
      </div>
    </Glass>
  );
}
