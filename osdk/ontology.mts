import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMineralActor = defineObject({
  apiName: "MineralActor",
  displayName: "Mineral Actor",
  pluralDisplayName: "Mineral Actors",
  description: "A registered DID-bearing entity that participates in rare-earth supply-chain coverage tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    actorType: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRareEarthRegion = defineObject({
  apiName: "RareEarthRegion",
  displayName: "Rare Earth Region",
  pluralDisplayName: "Rare Earth Regions",
  description: "A geographic region designated for rare-earth mineral coverage monitoring.",
  primaryKeyPropertyApiName: "regionId",
  titlePropertyApiName: "regionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    regionId: str(),
    regionName: str(),
    latitude: dbl(),
    longitude: dbl(),
    mineralConcentration: dbl(),
    monitoringEnabled: bool(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageRecord = defineObject({
  apiName: "CoverageRecord",
  displayName: "Coverage Record",
  pluralDisplayName: "Coverage Records",
  description: "A point-in-time measurement of rare-earth mineral coverage for a specific region and actor.",
  primaryKeyPropertyApiName: "coverageId",
  titlePropertyApiName: "coverageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    coverageId: str(),
    measurementValue: dbl(),
    measurementTimestamp: ts(),
    instrumentId: str(),
    isVerified: bool(),
    regionId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageAlert = defineObject({
  apiName: "CoverageAlert",
  displayName: "Coverage Alert",
  pluralDisplayName: "Coverage Alerts",
  description: "An alert raised when coverage measurements fall below or exceed defined thresholds.",
  primaryKeyPropertyApiName: "alertId",
  titlePropertyApiName: "alertId",
  implementsInterfaces: interfaceMapping,
  properties: {
    alertId: str(),
    alertSeverity: str(),
    alertTimestamp: ts(),
    thresholdValue: dbl(),
    isAcknowledged: bool(),
    coverageId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDidRegistryEntry = defineObject({
  apiName: "DidRegistryEntry",
  displayName: "DID Registry Entry",
  pluralDisplayName: "DID Registry Entrys",
  description: "An entry in the Decentralized Identifier registry used for mineral actor identity verification.",
  primaryKeyPropertyApiName: "registryEntryId",
  titlePropertyApiName: "registryEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryEntryId: str(),
    didValue: str(),
    verificationMethod: str(),
    registryTimestamp: ts(),
    isVerified: bool(),
    entityId: str(),
    regionId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorRegionAssignment = defineLink({
  apiName: "actorRegionAssignment",
  one: {
    object: objMineralActor,
    metadata: {
      apiName: "regionAssignments",
      displayName: "regionAssignments",
      pluralDisplayName: "regionAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRareEarthRegion,
    metadata: {
      apiName: "assignedActors",
      displayName: "assignedActors",
      pluralDisplayName: "assignedActors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegionCoverageRecord = defineLink({
  apiName: "regionCoverageRecord",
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
      apiName: "parentRegion",
      displayName: "parentRegion",
      pluralDisplayName: "parentRegion",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "regionId",
});

export const linkCoverageRecordAlert = defineLink({
  apiName: "coverageRecordAlert",
  one: {
    object: objCoverageRecord,
    metadata: {
      apiName: "triggeredAlerts",
      displayName: "triggeredAlerts",
      pluralDisplayName: "triggeredAlerts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoverageAlert,
    metadata: {
      apiName: "sourceRecord",
      displayName: "sourceRecord",
      pluralDisplayName: "sourceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "coverageId",
});

export const linkActorDidRegistry = defineLink({
  apiName: "actorDidRegistry",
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
      apiName: "registeredActor",
      displayName: "registeredActor",
      pluralDisplayName: "registeredActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegionDidRegistry = defineLink({
  apiName: "regionDidRegistry",
  one: {
    object: objRareEarthRegion,
    metadata: {
      apiName: "regionDidEntries",
      displayName: "regionDidEntries",
      pluralDisplayName: "regionDidEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDidRegistryEntry,
    metadata: {
      apiName: "parentRegion",
      displayName: "parentRegion",
      pluralDisplayName: "parentRegion",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "regionId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "rareEarthCoverageToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "rareEarthCoverageGovernedRecords",
      displayName: "rareEarthCoverageGovernedRecords",
      pluralDisplayName: "rareEarthCoverageGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMineralActor,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "rareEarthCoverageToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "rareEarthCoverageDomainItems",
      displayName: "rareEarthCoverageDomainItems",
      pluralDisplayName: "rareEarthCoverageDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMineralActor,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterMineralActor = defineCreateObjectAction({
  objectType: objMineralActor,
  apiName: "register-mineral-actor",
  displayName: "Register Mineral Actor",
  description: "Registers a new mineral actor with a DID identity and assigns it to a rare-earth region.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    actorType: reqStr(),
    registrationTimestamp: reqTs(),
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
  description: "Sets the isActive flag to false, removing the actor from active supply-chain monitoring.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    actorType: reqStr(),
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
  description: "Records a new coverage measurement value for a region-actor pair with instrument metadata.",
  status: "active",
  parameterConfiguration: {
    coverageId: reqStr(),
    measurementValue: reqDbl(),
    measurementTimestamp: reqTs(),
    instrumentId: reqStr(),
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
  description: "Marks a coverage alert as acknowledged by the responsible operator.",
  status: "active",
  parameterConfiguration: {
    alertId: reqStr(),
    alertSeverity: reqStr(),
    alertTimestamp: reqTs(),
    thresholdValue: reqDbl(),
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
  description: "Runs cryptographic verification on a DID registry entry and updates the isVerified status.",
  status: "active",
  parameterConfiguration: {
    registryEntryId: reqStr(),
    didValue: reqStr(),
    verificationMethod: reqStr(),
    registryTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
