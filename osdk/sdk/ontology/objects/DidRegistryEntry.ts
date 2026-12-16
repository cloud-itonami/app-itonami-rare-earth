import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MineralActor } from './MineralActor.js';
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

export namespace DidRegistryEntry {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'didValue'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'ontologyVerificationState'
    | 'regionId'
    | 'registryEntryId'
    | 'registryTimestamp'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationMethod';

  export interface Links {
    readonly parentRegion: $SingleLinkAccessor<RareEarthRegion>;
    readonly registeredActor: $SingleLinkAccessor<MineralActor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DidValue'
     */
    readonly didValue: $PropType['string'] | undefined;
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
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionId'
     */
    readonly regionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistryEntryId'
     */
    readonly registryEntryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RegistryTimestamp'
     */
    readonly registryTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VerificationMethod'
     */
    readonly verificationMethod: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DidRegistryEntry, DidRegistryEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DidRegistryEntry.Props = keyof DidRegistryEntry.Props,
  > = $Osdk.Instance<DidRegistryEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DidRegistryEntry.Props = keyof DidRegistryEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DidRegistryEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DidRegistryEntry';
  primaryKeyApiName: 'registryEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DidRegistryEntry.ObjectSet;
    props: DidRegistryEntry.Props;
    linksType: DidRegistryEntry.Links;
    strictProps: DidRegistryEntry.StrictProps;
    requiredProps: 'registryEntryId';
    apiName: 'DidRegistryEntry';
    description: 'An entry in the Decentralized Identifier registry used for mineral actor identity verification.';
    displayName: 'DID Registry Entry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      parentRegion: $ObjectMetadata.Link<RareEarthRegion, false>;
      registeredActor: $ObjectMetadata.Link<MineralActor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'registryEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DidValue'
       */
      didValue: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionId'
       */
      regionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistryEntryId'
       */
      registryEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistryTimestamp'
       */
      registryTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VerificationMethod'
       */
      verificationMethod: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DidRegistryEntry';
    status: 'ACTIVE';
    titleProperty: 'registryEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const DidRegistryEntry = {
  type: 'object',
  apiName: 'DidRegistryEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'registryEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DidRegistryEntry',
  },
} satisfies DidRegistryEntry & { internalDoNotUseMetadata: { rid: string } } as DidRegistryEntry;
