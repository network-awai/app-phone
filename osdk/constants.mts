export const REPO_FULL_NAME = "network-awai/app-phone" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-phone-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appphonequeue" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppPhone" as const;
export const ONTOLOGY_DISPLAY_NAME = "App Phone Queue Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing phone call queue artifacts, AIUEOS pipeline publications, and Kotoba S-form registry parity within the network-awai product ecosystem." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/app-phone-queue-osdk/1" as const;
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
  "QueueParityTest": "entityId",
  "MigrationRecord": "entityId",
  "DappDocumentation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-queue-artifact": {
    "objectType": "AiueosPublication",
    "primaryKey": "entityId"
  },
  "register-kotoba-entry": {
    "objectType": "KotobaRegistryEntry",
    "primaryKey": "entityId"
  },
  "run-queue-parity-test": {
    "objectType": "QueueParityTest",
    "primaryKey": "entityId"
  },
  "initiate-migration": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  },
  "approve-dapp-documentation": {
    "objectType": "DappDocumentation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
