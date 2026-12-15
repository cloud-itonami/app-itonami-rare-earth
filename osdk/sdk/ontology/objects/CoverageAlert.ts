import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace CoverageAlert {
  export type PropertyKeys =
    | 'alertId'
    | 'coverageId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isAcknowledged'
    | 'messageContent'
    | 'severityLevel'
    | 'triggerTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coverageRecord: $SingleLinkAccessor<CoverageRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AlertId'
     */
    readonly alertId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CoverageId'
     */
    readonly coverageId: $PropType['string'] | undefined;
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
     *   display name: 'IsAcknowledged'
     */
    readonly isAcknowledged: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MessageContent'
     */
    readonly messageContent: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeverityLevel'
     */
    readonly severityLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TriggerTimestamp'
     */
    readonly triggerTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CoverageAlert, CoverageAlert.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoverageAlert.Props = keyof CoverageAlert.Props,
  > = $Osdk.Instance<CoverageAlert, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoverageAlert.Props = keyof CoverageAlert.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CoverageAlert extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CoverageAlert';
  primaryKeyApiName: 'alertId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CoverageAlert.ObjectSet;
    props: CoverageAlert.Props;
    linksType: CoverageAlert.Links;
    strictProps: CoverageAlert.StrictProps;
    requiredProps: 'alertId';
    apiName: 'CoverageAlert';
    description: 'An alert triggered when coverage data falls below a defined threshold or anomaly is detected.';
    displayName: 'Coverage Alert';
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
      coverageRecord: $ObjectMetadata.Link<CoverageRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'alertId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AlertId'
       */
      alertId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CoverageId'
       */
      coverageId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsAcknowledged'
       */
      isAcknowledged: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MessageContent'
       */
      messageContent: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeverityLevel'
       */
      severityLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TriggerTimestamp'
       */
      triggerTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.CoverageAlert';
    status: 'ACTIVE';
    titleProperty: 'alertId';
    type: 'object';
    visibility: undefined;
  };
}

export const CoverageAlert = {
  type: 'object',
  apiName: 'CoverageAlert',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'alertId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CoverageAlert',
  },
} satisfies CoverageAlert & { internalDoNotUseMetadata: { rid: string } } as CoverageAlert;
