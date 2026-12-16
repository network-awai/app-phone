<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-phone — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-phone-v1`
- **Display Name**: Phone Queue AIUEOS Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `appPhoneQueueAiueosToRepositoryAnchor` -> `gov.RepositoryAnchor`, `appPhoneQueueAiueosToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PhoneQueueArtifact` (PK: `entityId`) — A compiled AIUEOS phone queue artifact (WASM or EDN) published to the ontology with provenance and publication metadata.
- `AiueosPublication` (PK: `entityId`) — A publication record for an AIUEOS artifact, tracking provenance and publication metadata.
- `KotobaRegistryEntry` (PK: `entityId`) — A Kotoba S-form registry entry mapping a domain concept to its ontology representation.
- `MigrationRecord` (PK: `entityId`) — A record tracking a migration step from legacy EDN/CLJK artifacts to the OSDK ontology.
- `DappDocumentation` (PK: `entityId`) — Documentation artifact for the phone queue AIUEOS dapp, including usage guides and API references.
- `QueueParityTest` (PK: `entityId`) — A test record verifying behavioral parity between the legacy CLJK phone queue and the OSDK implementation.
