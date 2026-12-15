import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MineralActor } from './MineralActor.js';
import type { CoverageAlert } from './CoverageAlert.js';
import type { RareEarthRegion } from './RareEarthRegion.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CoverageRecord {
  export type PropertyKeys =
    | 'coverageId'
    | 'coveragePercentage'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'measurementTimestamp'
    | 'mineralType'
    | 'regionId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly actor: $SingleLinkAccessor<MineralActor>;
    readonly alerts: CoverageAlert.ObjectSet;
    readonly region: $SingleLinkAccessor<RareEarthRegion>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CoverageId'
     */
    readonly coverageId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CoveragePercentage'
     */
    readonly coveragePercentage: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasurementTimestamp'
     */
    readonly measurementTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MineralType'
     */
    readonly mineralType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionId'
     */
    readonly regionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CoverageRecord, CoverageRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoverageRecord.Props = keyof CoverageRecord.Props,
  > = $Osdk.Instance<CoverageRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoverageRecord.Props = keyof CoverageRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CoverageRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CoverageRecord';
  primaryKeyApiName: 'coverageId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CoverageRecord.ObjectSet;
    props: CoverageRecord.Props;
    linksType: CoverageRecord.Links;
    strictProps: CoverageRecord.StrictProps;
    requiredProps: 'coverageId';
    apiName: 'CoverageRecord';
    description: 'A record of rare-earth mineral coverage data associated with a specific actor or region.';
    displayName: 'Coverage Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      actor: $ObjectMetadata.Link<MineralActor, false>;
      alerts: $ObjectMetadata.Link<CoverageAlert, true>;
      region: $ObjectMetadata.Link<RareEarthRegion, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'coverageId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CoverageId'
       */
      coverageId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CoveragePercentage'
       */
      coveragePercentage: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasurementTimestamp'
       */
      measurementTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MineralType'
       */
      mineralType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionId'
       */
      regionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CoverageRecord';
    status: 'ACTIVE';
    titleProperty: 'coverageId';
    type: 'object';
    visibility: undefined;
  };
}

export const CoverageRecord = {
  type: 'object',
  apiName: 'CoverageRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'coverageId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CoverageRecord',
  },
} satisfies CoverageRecord & { internalDoNotUseMetadata: { rid: string } } as CoverageRecord;
