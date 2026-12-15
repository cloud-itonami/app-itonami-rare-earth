export const REPO_FULL_NAME = "cloud-itonami/app-itonami-rare-earth" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-rare-earth-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.rareearthcoverage" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRareEarth" as const;
export const ONTOLOGY_DISPLAY_NAME = "Rare Earth Coverage Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking rare-earth mineral actors, coverage data, and DID registry entries across the rare-earth-ui appview." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/rare-earth-coverage-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MineralActor": "entityId",
  "CoverageRecord": "coverageId",
  "DidRegistryEntry": "registryEntryId",
  "RareEarthRegion": "regionId",
  "CoverageAlert": "alertId"
} as const;
export const ACTION_BINDINGS = {
  "register-mineral-actor": {
    "objectType": "MineralActor",
    "primaryKey": "entityId"
  },
  "update-coverage-measurement": {
    "objectType": "CoverageRecord",
    "primaryKey": "coverageId"
  },
  "verify-did-registry-entry": {
    "objectType": "DidRegistryEntry",
    "primaryKey": "registryEntryId"
  },
  "acknowledge-coverage-alert": {
    "objectType": "CoverageAlert",
    "primaryKey": "alertId"
  },
  "deactivate-mineral-actor": {
    "objectType": "MineralActor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
