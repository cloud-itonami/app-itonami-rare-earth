export const REPO_FULL_NAME = "cloud-itonami/app-itonami-rare-earth" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-rare-earth-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.rareearthcoverage" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRareEarth" as const;
export const ONTOLOGY_DISPLAY_NAME = "Rare Earth Coverage Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for rare-earth mineral actor DID registration, coverage measurement, and alerting across the Itonami appview platform." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "rareEarthCoverageToRepositoryAnchor",
    "fromObject": "MineralActor",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "rareEarthCoverageToCanonicalParent",
    "fromObject": "MineralActor",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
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
  "RareEarthRegion": "regionId",
  "CoverageRecord": "coverageId",
  "CoverageAlert": "alertId",
  "DidRegistryEntry": "registryEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-mineral-actor": {
    "objectType": "MineralActor",
    "primaryKey": "entityId"
  },
  "deactivate-mineral-actor": {
    "objectType": "MineralActor",
    "primaryKey": "entityId"
  },
  "update-coverage-measurement": {
    "objectType": "CoverageRecord",
    "primaryKey": "coverageId"
  },
  "acknowledge-coverage-alert": {
    "objectType": "CoverageAlert",
    "primaryKey": "alertId"
  },
  "verify-did-registry-entry": {
    "objectType": "DidRegistryEntry",
    "primaryKey": "registryEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
