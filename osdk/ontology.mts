import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-rare-earth under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMineralActor = defineObject({
  apiName: "MineralActor",
  displayName: "Mineral Actor",
  pluralDisplayName: "Mineral Actors",
  description: "An entity (person, org, or DID) registered in the rare-earth mineral actor registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    didIdentifier: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    regionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageRecord = defineObject({
  apiName: "CoverageRecord",
  displayName: "Coverage Record",
  pluralDisplayName: "Coverage Records",
  description: "A record of rare-earth mineral coverage data associated with a specific actor or region.",
  primaryKeyPropertyApiName: "coverageId",
  titlePropertyApiName: "coverageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    coverageId: str(),
    mineralType: str(),
    coveragePercentage: dbl(),
    measurementTimestamp: ts(),
    isVerified: bool(),
    entityId: str(),
    regionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDidRegistryEntry = defineObject({
  apiName: "DidRegistryEntry",
  displayName: "DID Registry Entry",
  pluralDisplayName: "DID Registry Entrys",
  description: "An entry in the decentralized identifier registry mapping DIDs to mineral actors.",
  primaryKeyPropertyApiName: "registryEntryId",
  titlePropertyApiName: "registryEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryEntryId: str(),
    didValue: str(),
    linkedActorId: str(),
    verificationStatus: str(),
    lastUpdated: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRareEarthRegion = defineObject({
  apiName: "RareEarthRegion",
  displayName: "Rare Earth Region",
  pluralDisplayName: "Rare Earth Regions",
  description: "A geographic region tracked for rare-earth mineral coverage and activity.",
  primaryKeyPropertyApiName: "regionId",
  titlePropertyApiName: "regionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    regionId: str(),
    regionName: str(),
    latitude: dbl(),
    longitude: dbl(),
    monitoringActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageAlert = defineObject({
  apiName: "CoverageAlert",
  displayName: "Coverage Alert",
  pluralDisplayName: "Coverage Alerts",
  description: "An alert triggered when coverage data falls below a defined threshold or anomaly is detected.",
  primaryKeyPropertyApiName: "alertId",
  titlePropertyApiName: "alertId",
  implementsInterfaces: interfaceMapping,
  properties: {
    alertId: str(),
    severityLevel: str(),
    triggerTimestamp: ts(),
    isAcknowledged: bool(),
    messageContent: str(),
    coverageId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorHasCoverageRecord = defineLink({
  apiName: "actorHasCoverageRecord",
  one: {
    object: objMineralActor,
    metadata: {
      apiName: "coverageRecords",
      displayName: "coverageRecords",
      pluralDisplayName: "coverageRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoverageRecord,
    metadata: {
      apiName: "actor",
      displayName: "actor",
      pluralDisplayName: "actor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorHasDidEntry = defineLink({
  apiName: "actorHasDidEntry",
  one: {
    object: objMineralActor,
    metadata: {
      apiName: "didEntries",
      displayName: "didEntries",
      pluralDisplayName: "didEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDidRegistryEntry,
    metadata: {
      apiName: "actor",
      displayName: "actor",
      pluralDisplayName: "actor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegionContainsActor = defineLink({
  apiName: "regionContainsActor",
  one: {
    object: objRareEarthRegion,
    metadata: {
      apiName: "actors",
      displayName: "actors",
      pluralDisplayName: "actors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMineralActor,
    metadata: {
      apiName: "region",
      displayName: "region",
      pluralDisplayName: "region",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "regionId",
});

export const linkCoverageRecordTriggeredAlert = defineLink({
  apiName: "coverageRecordTriggeredAlert",
  one: {
    object: objCoverageRecord,
    metadata: {
      apiName: "alerts",
      displayName: "alerts",
      pluralDisplayName: "alerts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoverageAlert,
    metadata: {
      apiName: "coverageRecord",
      displayName: "coverageRecord",
      pluralDisplayName: "coverageRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "coverageId",
});

export const linkRegionHasCoverageData = defineLink({
  apiName: "regionHasCoverageData",
  one: {
    object: objRareEarthRegion,
    metadata: {
      apiName: "coverageRecords",
      displayName: "coverageRecords",
      pluralDisplayName: "coverageRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoverageRecord,
    metadata: {
      apiName: "region",
      displayName: "region",
      pluralDisplayName: "region",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "regionId",
});

export const actionRegisterMineralActor = defineCreateObjectAction({
  objectType: objMineralActor,
  apiName: "register-mineral-actor",
  displayName: "Register Mineral Actor",
  description: "Registers a new mineral actor with a DID identifier in the rare-earth registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayName: reqStr(),
    didIdentifier: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateCoverageMeasurement = defineCreateObjectAction({
  objectType: objCoverageRecord,
  apiName: "update-coverage-measurement",
  displayName: "Update Coverage Measurement",
  description: "Updates the coverage percentage and timestamp for an existing coverage record.",
  status: "active",
  parameterConfiguration: {
    coverageId: reqStr(),
    mineralType: reqStr(),
    coveragePercentage: reqDbl(),
    measurementTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyDidRegistryEntry = defineCreateObjectAction({
  objectType: objDidRegistryEntry,
  apiName: "verify-did-registry-entry",
  displayName: "Verify DID Registry Entry",
  description: "Marks a DID registry entry as verified after independent validation.",
  status: "active",
  parameterConfiguration: {
    registryEntryId: reqStr(),
    didValue: reqStr(),
    linkedActorId: reqStr(),
    verificationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcknowledgeCoverageAlert = defineCreateObjectAction({
  objectType: objCoverageAlert,
  apiName: "acknowledge-coverage-alert",
  displayName: "Acknowledge Coverage Alert",
  description: "Acknowledges an active coverage alert and records the acknowledgment timestamp.",
  status: "active",
  parameterConfiguration: {
    alertId: reqStr(),
    severityLevel: reqStr(),
    triggerTimestamp: reqTs(),
    isAcknowledged: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateMineralActor = defineCreateObjectAction({
  objectType: objMineralActor,
  apiName: "deactivate-mineral-actor",
  displayName: "Deactivate Mineral Actor",
  description: "Sets the isActive flag to false for a mineral actor, removing them from active registry listings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayName: reqStr(),
    didIdentifier: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
