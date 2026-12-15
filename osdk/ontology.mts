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
  description: "Common governed interface for network-awai/app-phone under ADR-2608130100 and ADR-0093.",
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

export const objPhoneQueueArtifact = defineObject({
  apiName: "PhoneQueueArtifact",
  displayName: "Phone Queue Artifact",
  pluralDisplayName: "Phone Queue Artifacts",
  description: "Represents a compiled or source phone queue artifact managed within the aiueos pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactId: str(),
    artifactFormat: str(),
    buildTimestamp: ts(),
    isPublished: bool(),
    queueDepth: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAiueosPublication = defineObject({
  apiName: "AiueosPublication",
  displayName: "AIUEOS Publication",
  pluralDisplayName: "AIUEOS Publications",
  description: "Tracks a publication event for an AIUEOS artifact including provenance and distribution metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationId: str(),
    publicationChannel: str(),
    provenanceHash: str(),
    publishedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRegistryEntry = defineObject({
  apiName: "KotobaRegistryEntry",
  displayName: "Kotoba Registry Entry",
  pluralDisplayName: "Kotoba Registry Entrys",
  description: "A single entry in the Kotoba S-form registry mapping TypeScript types to ontology object definitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryId: str(),
    sFormName: str(),
    typeSignature: str(),
    registryVersion: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQueueParityTest = defineObject({
  apiName: "QueueParityTest",
  displayName: "Queue Parity Test",
  pluralDisplayName: "Queue Parity Tests",
  description: "Represents a Clojure test artifact that validates parity between TypeScript and Clojure implementations of the phone queue.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testId: str(),
    testSuitePath: str(),
    lastRunTimestamp: ts(),
    passRate: dbl(),
    isParityConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "Tracks a migration step from legacy phone queue format to the current AIUEOS pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationId: str(),
    sourceFormat: str(),
    targetFormat: str(),
    migratedAt: ts(),
    isReversible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDappDocumentation = defineObject({
  apiName: "DappDocumentation",
  displayName: "DApp Documentation",
  pluralDisplayName: "DApp Documentations",
  description: "Documentation artifact describing the phone queue decentralized application interface and usage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    docId: str(),
    docPath: str(),
    lastUpdated: ts(),
    wordCount: int(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasAiueosPublication = defineLink({
  apiName: "hasAiueosPublication",
  one: {
    object: objPhoneQueueArtifact,
    metadata: {
      apiName: "publications",
      displayName: "publications",
      pluralDisplayName: "publications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueosPublication,
    metadata: {
      apiName: "sourceArtifact",
      displayName: "sourceArtifact",
      pluralDisplayName: "sourceArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegisteredInKotoba = defineLink({
  apiName: "registeredInKotoba",
  one: {
    object: objPhoneQueueArtifact,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaRegistryEntry,
    metadata: {
      apiName: "registeredArtifact",
      displayName: "registeredArtifact",
      pluralDisplayName: "registeredArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidatedByParityTest = defineLink({
  apiName: "validatedByParityTest",
  one: {
    object: objKotobaRegistryEntry,
    metadata: {
      apiName: "parityTests",
      displayName: "parityTests",
      pluralDisplayName: "parityTests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQueueParityTest,
    metadata: {
      apiName: "validatedEntry",
      displayName: "validatedEntry",
      pluralDisplayName: "validatedEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigratedFrom = defineLink({
  apiName: "migratedFrom",
  one: {
    object: objPhoneQueueArtifact,
    metadata: {
      apiName: "migrationRecords",
      displayName: "migrationRecords",
      pluralDisplayName: "migrationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationRecord,
    metadata: {
      apiName: "migrationTarget",
      displayName: "migrationTarget",
      pluralDisplayName: "migrationTarget",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDocumentedBy = defineLink({
  apiName: "documentedBy",
  one: {
    object: objPhoneQueueArtifact,
    metadata: {
      apiName: "documentation",
      displayName: "documentation",
      pluralDisplayName: "documentation",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDappDocumentation,
    metadata: {
      apiName: "documentedArtifact",
      displayName: "documentedArtifact",
      pluralDisplayName: "documentedArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishQueueArtifact = defineCreateObjectAction({
  objectType: objAiueosPublication,
  apiName: "publish-queue-artifact",
  displayName: "Publish Queue Artifact",
  description: "Creates a new publication record for a phone queue artifact and marks it as published.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationId: reqStr(),
    publicationChannel: reqStr(),
    provenanceHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterKotobaEntry = defineCreateObjectAction({
  objectType: objKotobaRegistryEntry,
  apiName: "register-kotoba-entry",
  displayName: "Register Kotoba Entry",
  description: "Registers a new S-form type definition in the Kotoba registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryId: reqStr(),
    sFormName: reqStr(),
    typeSignature: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunQueueParityTest = defineCreateObjectAction({
  objectType: objQueueParityTest,
  apiName: "run-queue-parity-test",
  displayName: "Run Queue Parity Test",
  description: "Executes the Clojure parity test suite and updates the pass rate and confirmation status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testId: reqStr(),
    testSuitePath: reqStr(),
    lastRunTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateMigration = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "initiate-migration",
  displayName: "Initiate Migration",
  description: "Creates a migration record to transition a phone queue artifact from a legacy format.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationId: reqStr(),
    sourceFormat: reqStr(),
    targetFormat: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveDappDocumentation = defineCreateObjectAction({
  objectType: objDappDocumentation,
  apiName: "approve-dapp-documentation",
  displayName: "Approve DApp Documentation",
  description: "Marks a documentation artifact as reviewed and approved for publication.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    docId: reqStr(),
    docPath: reqStr(),
    lastUpdated: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
