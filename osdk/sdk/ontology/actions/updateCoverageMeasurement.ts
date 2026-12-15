import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateCoverageMeasurement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coverageId: {
      displayName: 'CoverageId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    coveragePercentage: {
      displayName: 'CoveragePercentage';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    measurementTimestamp: {
      displayName: 'MeasurementTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    mineralType: {
      displayName: 'MineralType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regionId: {
      displayName: 'RegionId';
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
  };

  /**
   * Updates the coverage percentage and timestamp for an existing coverage record.
   */
  export interface Params {
    readonly coverageId: ActionParam.PrimitiveType<'string'>;

    readonly coveragePercentage: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measurementTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly mineralType: ActionParam.PrimitiveType<'string'>;

    readonly regionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the coverage percentage and timestamp for an existing coverage record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateCoverageMeasurement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateCoverageMeasurement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the coverage percentage and timestamp for an existing coverage record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} coverageId
 * @param {ActionParam.PrimitiveType<"double">} coveragePercentage
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} measurementTimestamp
 * @param {ActionParam.PrimitiveType<"string">} mineralType
 * @param {ActionParam.PrimitiveType<"string">} [regionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateCoverageMeasurement extends ActionDefinition<updateCoverageMeasurement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateCoverageMeasurement';
    description: 'Updates the coverage percentage and timestamp for an existing coverage record.';
    displayName: 'Update Coverage Measurement';
    modifiedEntities: {
      CoverageRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: updateCoverageMeasurement.ParamsDefinition;
    rid: 'ri.action.update-coverage-measurement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-coverage-measurement';

    signatures: updateCoverageMeasurement.Signatures;
  };
  apiName: 'updateCoverageMeasurement';
  type: 'action';
  unsanitizedApiName: 'update-coverage-measurement';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateCoverageMeasurement: updateCoverageMeasurement = {
  apiName: 'updateCoverageMeasurement',
  type: 'action',
  unsanitizedApiName: 'update-coverage-measurement',
  osdkMetadata: $osdkMetadata,
};
