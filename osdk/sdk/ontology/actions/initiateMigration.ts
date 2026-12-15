import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateMigration {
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
    isReversible: {
      displayName: 'IsReversible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    migratedAt: {
      displayName: 'MigratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    migrationId: {
      displayName: 'MigrationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceFormat: {
      displayName: 'SourceFormat';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetFormat: {
      displayName: 'TargetFormat';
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
   * Creates a migration record to transition a phone queue artifact from a legacy format.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReversible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly migratedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly migrationId: ActionParam.PrimitiveType<'string'>;

    readonly sourceFormat: ActionParam.PrimitiveType<'string'>;

    readonly targetFormat: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a migration record to transition a phone queue artifact from a legacy format.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateMigration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateMigration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a migration record to transition a phone queue artifact from a legacy format.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isReversible]
 * @param {ActionParam.PrimitiveType<"timestamp">} [migratedAt]
 * @param {ActionParam.PrimitiveType<"string">} migrationId
 * @param {ActionParam.PrimitiveType<"string">} sourceFormat
 * @param {ActionParam.PrimitiveType<"string">} targetFormat
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateMigration extends ActionDefinition<initiateMigration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateMigration';
    description: 'Creates a migration record to transition a phone queue artifact from a legacy format.';
    displayName: 'Initiate Migration';
    modifiedEntities: {
      MigrationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateMigration.ParamsDefinition;
    rid: 'ri.action.initiate-migration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-migration';

    signatures: initiateMigration.Signatures;
  };
  apiName: 'initiateMigration';
  type: 'action';
  unsanitizedApiName: 'initiate-migration';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateMigration: initiateMigration = {
  apiName: 'initiateMigration',
  type: 'action',
  unsanitizedApiName: 'initiate-migration',
  osdkMetadata: $osdkMetadata,
};
