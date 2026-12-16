import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyDidRegistryEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    didValue: {
      displayName: 'DidValue';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
      nullable: true;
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    regionId: {
      displayName: 'RegionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registryEntryId: {
      displayName: 'RegistryEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registryTimestamp: {
      displayName: 'RegistryTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
    verificationMethod: {
      displayName: 'VerificationMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Runs cryptographic verification on a DID registry entry and updates the isVerified status.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly didValue: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly regionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly registryEntryId: ActionParam.PrimitiveType<'string'>;

    readonly registryTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationMethod: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs cryptographic verification on a DID registry entry and updates the isVerified status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyDidRegistryEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyDidRegistryEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs cryptographic verification on a DID registry entry and updates the isVerified status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} didValue
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [regionId]
 * @param {ActionParam.PrimitiveType<"string">} registryEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} registryTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationMethod
 */
export interface verifyDidRegistryEntry extends ActionDefinition<verifyDidRegistryEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyDidRegistryEntry';
    description: 'Runs cryptographic verification on a DID registry entry and updates the isVerified status.';
    displayName: 'Verify DID Registry Entry';
    modifiedEntities: {
      DidRegistryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyDidRegistryEntry.ParamsDefinition;
    rid: 'ri.action.verify-did-registry-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-did-registry-entry';

    signatures: verifyDidRegistryEntry.Signatures;
  };
  apiName: 'verifyDidRegistryEntry';
  type: 'action';
  unsanitizedApiName: 'verify-did-registry-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyDidRegistryEntry: verifyDidRegistryEntry = {
  apiName: 'verifyDidRegistryEntry',
  type: 'action',
  unsanitizedApiName: 'verify-did-registry-entry',
  osdkMetadata: $osdkMetadata,
};
