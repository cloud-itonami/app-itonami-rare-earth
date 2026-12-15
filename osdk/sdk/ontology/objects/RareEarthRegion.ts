import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MineralActor } from './MineralActor.js';
import type { CoverageRecord } from './CoverageRecord.js';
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

export namespace RareEarthRegion {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'latitude'
    | 'longitude'
    | 'monitoringActive'
    | 'regionId'
    | 'regionName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly actors: MineralActor.ObjectSet;
    readonly coverageRecords: CoverageRecord.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'Latitude'
     */
    readonly latitude: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Longitude'
     */
    readonly longitude: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MonitoringActive'
     */
    readonly monitoringActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionId'
     */
    readonly regionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RegionName'
     */
    readonly regionName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RareEarthRegion, RareEarthRegion.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RareEarthRegion.Props = keyof RareEarthRegion.Props,
  > = $Osdk.Instance<RareEarthRegion, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RareEarthRegion.Props = keyof RareEarthRegion.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RareEarthRegion extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RareEarthRegion';
  primaryKeyApiName: 'regionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RareEarthRegion.ObjectSet;
    props: RareEarthRegion.Props;
    linksType: RareEarthRegion.Links;
    strictProps: RareEarthRegion.StrictProps;
    requiredProps: 'regionId';
    apiName: 'RareEarthRegion';
    description: 'A geographic region tracked for rare-earth mineral coverage and activity.';
    displayName: 'Rare Earth Region';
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
      actors: $ObjectMetadata.Link<MineralActor, true>;
      coverageRecords: $ObjectMetadata.Link<CoverageRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'regionId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'Latitude'
       */
      latitude: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Longitude'
       */
      longitude: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MonitoringActive'
       */
      monitoringActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionId'
       */
      regionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionName'
       */
      regionName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RareEarthRegion';
    status: 'ACTIVE';
    titleProperty: 'regionId';
    type: 'object';
    visibility: undefined;
  };
}

export const RareEarthRegion = {
  type: 'object',
  apiName: 'RareEarthRegion',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'regionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RareEarthRegion',
  },
} satisfies RareEarthRegion & { internalDoNotUseMetadata: { rid: string } } as RareEarthRegion;
