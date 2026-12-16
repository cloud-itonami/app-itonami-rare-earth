<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-rare-earth — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-rare-earth-v1`
- **Display Name**: Rare Earth Coverage Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `rareEarthCoverageToRepositoryAnchor` -> `gov.RepositoryAnchor`, `rareEarthCoverageToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `MineralActor` (PK: `entityId`) — A registered DID-bearing entity that participates in rare-earth supply-chain coverage tracking.
- `RareEarthRegion` (PK: `regionId`) — A geographic region designated for rare-earth mineral coverage monitoring.
- `CoverageRecord` (PK: `coverageId`) — A point-in-time measurement of rare-earth mineral coverage for a specific region and actor.
- `CoverageAlert` (PK: `alertId`) — An alert raised when coverage measurements fall below or exceed defined thresholds.
- `DidRegistryEntry` (PK: `registryEntryId`) — An entry in the Decentralized Identifier registry used for mineral actor identity verification.
