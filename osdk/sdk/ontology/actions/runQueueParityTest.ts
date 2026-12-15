import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runQueueParityTest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isParityConfirmed: {
      displayName: 'IsParityConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRunTimestamp: {
      displayName: 'LastRunTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    passRate: {
      displayName: 'PassRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    testId: {
      displayName: 'TestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testSuitePath: {
      displayName: 'TestSuitePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Executes the Clojure parity test suite and updates the pass rate and confirmation status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isParityConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRunTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly passRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly testId: ActionParam.PrimitiveType<'string'>;

    readonly testSuitePath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes the Clojure parity test suite and updates the pass rate and confirmation status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runQueueParityTest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runQueueParityTest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes the Clojure parity test suite and updates the pass rate and confirmation status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isParityConfirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastRunTimestamp
 * @param {ActionParam.PrimitiveType<"double">} [passRate]
 * @param {ActionParam.PrimitiveType<"string">} testId
 * @param {ActionParam.PrimitiveType<"string">} testSuitePath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runQueueParityTest extends ActionDefinition<runQueueParityTest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runQueueParityTest';
    description: 'Executes the Clojure parity test suite and updates the pass rate and confirmation status.';
    displayName: 'Run Queue Parity Test';
    modifiedEntities: {
      QueueParityTest: {
        created: true;
        modified: false;
      };
    };
    parameters: runQueueParityTest.ParamsDefinition;
    rid: 'ri.action.run-queue-parity-test';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-queue-parity-test';

    signatures: runQueueParityTest.Signatures;
  };
  apiName: 'runQueueParityTest';
  type: 'action';
  unsanitizedApiName: 'run-queue-parity-test';
  osdkMetadata: typeof $osdkMetadata;
}

export const runQueueParityTest: runQueueParityTest = {
  apiName: 'runQueueParityTest',
  type: 'action',
  unsanitizedApiName: 'run-queue-parity-test',
  osdkMetadata: $osdkMetadata,
};
