export interface ArchitecturePillarConfig {
  key: string;
  accent: string;
  labelKey: string;
  descKey: string;
}

export const ARCHITECTURE_PILLARS: ArchitecturePillarConfig[] = [
  {
    key: "routing",
    accent: "var(--accent-cobalt)",
    labelKey: "architecture.routing.label",
    descKey: "architecture.routing.desc",
  },
  {
    key: "content",
    accent: "var(--accent-teal)",
    labelKey: "architecture.content.label",
    descKey: "architecture.content.desc",
  },
  {
    key: "quality",
    accent: "var(--accent-amber)",
    labelKey: "architecture.quality.label",
    descKey: "architecture.quality.desc",
  },
];

export interface DeliveryStageConfig {
  key: string;
  accent: string;
  labelKey: string;
  descKey: string;
}

export const DELIVERY_STAGES: DeliveryStageConfig[] = [
  {
    key: "metadata",
    accent: "var(--accent-cobalt)",
    labelKey: "delivery.metadata.label",
    descKey: "delivery.metadata.desc",
  },
  {
    key: "testing",
    accent: "var(--accent-teal)",
    labelKey: "delivery.testing.label",
    descKey: "delivery.testing.desc",
  },
  {
    key: "automation",
    accent: "var(--accent-amber)",
    labelKey: "delivery.automation.label",
    descKey: "delivery.automation.desc",
  },
];

export const PAGE_ACCENTS = {
  home: "var(--accent-cobalt)",
  about: "var(--accent-teal)",
  features: "var(--accent-amber)",
} as const;
