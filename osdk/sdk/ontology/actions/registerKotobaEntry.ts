import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerKotobaEntry {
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
    entryId: {
      displayName: 'EntryId';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registryVersion: {
      displayName: 'RegistryVersion';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sFormName: {
      displayName: 'SFormName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    typeSignature: {
      displayName: 'TypeSignature';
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
   * Registers a new S-form type definition in the Kotoba registry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registryVersion?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sFormName: ActionParam.PrimitiveType<'string'>;

    readonly typeSignature: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new S-form type definition in the Kotoba registry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerKotobaEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerKotobaEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new S-form type definition in the Kotoba registry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} [registryVersion]
 * @param {ActionParam.PrimitiveType<"string">} sFormName
 * @param {ActionParam.PrimitiveType<"string">} typeSignature
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerKotobaEntry extends ActionDefinition<registerKotobaEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerKotobaEntry';
    description: 'Registers a new S-form type definition in the Kotoba registry.';
    displayName: 'Register Kotoba Entry';
    modifiedEntities: {
      KotobaRegistryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerKotobaEntry.ParamsDefinition;
    rid: 'ri.action.register-kotoba-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-kotoba-entry';

    signatures: registerKotobaEntry.Signatures;
  };
  apiName: 'registerKotobaEntry';
  type: 'action';
  unsanitizedApiName: 'register-kotoba-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerKotobaEntry: registerKotobaEntry = {
  apiName: 'registerKotobaEntry',
  type: 'action',
  unsanitizedApiName: 'register-kotoba-entry',
  osdkMetadata: $osdkMetadata,
};
