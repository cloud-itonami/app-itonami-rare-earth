import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace acknowledgeCoverageAlert {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    alertId: {
      displayName: 'AlertId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    coverageId: {
      displayName: 'CoverageId';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    isAcknowledged: {
      displayName: 'IsAcknowledged';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    messageContent: {
      displayName: 'MessageContent';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    triggerTimestamp: {
      displayName: 'TriggerTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Acknowledges an active coverage alert and records the acknowledgment timestamp.
   */
  export interface Params {
    readonly alertId: ActionParam.PrimitiveType<'string'>;

    readonly coverageId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAcknowledged: ActionParam.PrimitiveType<'boolean'>;

    readonly messageContent?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'string'>;

    readonly triggerTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Acknowledges an active coverage alert and records the acknowledgment timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: acknowledgeCoverageAlert.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<acknowledgeCoverageAlert.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Acknowledges an active coverage alert and records the acknowledgment timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} alertId
 * @param {ActionParam.PrimitiveType<"string">} [coverageId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isAcknowledged
 * @param {ActionParam.PrimitiveType<"string">} [messageContent]
 * @param {ActionParam.PrimitiveType<"string">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} triggerTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface acknowledgeCoverageAlert extends ActionDefinition<acknowledgeCoverageAlert.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'acknowledgeCoverageAlert';
    description: 'Acknowledges an active coverage alert and records the acknowledgment timestamp.';
    displayName: 'Acknowledge Coverage Alert';
    modifiedEntities: {
      CoverageAlert: {
        created: true;
        modified: false;
      };
    };
    parameters: acknowledgeCoverageAlert.ParamsDefinition;
    rid: 'ri.action.acknowledge-coverage-alert';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'acknowledge-coverage-alert';

    signatures: acknowledgeCoverageAlert.Signatures;
  };
  apiName: 'acknowledgeCoverageAlert';
  type: 'action';
  unsanitizedApiName: 'acknowledge-coverage-alert';
  osdkMetadata: typeof $osdkMetadata;
}

export const acknowledgeCoverageAlert: acknowledgeCoverageAlert = {
  apiName: 'acknowledgeCoverageAlert',
  type: 'action',
  unsanitizedApiName: 'acknowledge-coverage-alert',
  osdkMetadata: $osdkMetadata,
};
