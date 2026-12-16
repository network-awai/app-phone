export const REPO_FULL_NAME = "network-awai/app-phone" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-phone-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appphonequeueaiueos" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppPhone" as const;
export const ONTOLOGY_DISPLAY_NAME = "Phone Queue AIUEOS Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the network-awai phone queue pipeline, covering AIUEOS artifact publication, Kotoba registry entries, migration records, dapp documentation, and queue parity testing." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "appPhoneQueueAiueosToRepositoryAnchor",
    "fromObject": "PhoneQueueArtifact",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "appPhoneQueueAiueosToCanonicalParent",
    "fromObject": "PhoneQueueArtifact",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/app-phone-queue-aiueos-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PhoneQueueArtifact": "entityId",
  "AiueosPublication": "entityId",
  "KotobaRegistryEntry": "entityId",
  "MigrationRecord": "entityId",
  "DappDocumentation": "entityId",
  "QueueParityTest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-queue-artifact": {
    "objectType": "PhoneQueueArtifact",
    "primaryKey": "entityId"
  },
  "register-kotoba-entry": {
    "objectType": "KotobaRegistryEntry",
    "primaryKey": "entityId"
  },
  "initiate-migration": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  },
  "approve-dapp-documentation": {
    "objectType": "DappDocumentation",
    "primaryKey": "entityId"
  },
  "run-queue-parity-test": {
    "objectType": "QueueParityTest",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
