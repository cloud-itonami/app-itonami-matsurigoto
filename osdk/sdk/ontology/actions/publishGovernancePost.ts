import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishGovernancePost {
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
    isSigned: {
      displayName: 'IsSigned';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    postContent: {
      displayName: 'PostContent';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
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
    voteWeight: {
      displayName: 'VoteWeight';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Publishes a signed governance post to the mesh for transparent public statecraft documentation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSigned: ActionParam.PrimitiveType<'boolean'>;

    readonly postContent: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voteWeight?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a signed governance post to the mesh for transparent public statecraft documentation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishGovernancePost.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishGovernancePost.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a signed governance post to the mesh for transparent public statecraft documentation.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isSigned
 * @param {ActionParam.PrimitiveType<"string">} postContent
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [voteWeight]
 */
export interface publishGovernancePost extends ActionDefinition<publishGovernancePost.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishGovernancePost';
    description: 'Publishes a signed governance post to the mesh for transparent public statecraft documentation.';
    displayName: 'Publish Governance Post';
    modifiedEntities: {
      GovernancePost: {
        created: true;
        modified: false;
      };
    };
    parameters: publishGovernancePost.ParamsDefinition;
    rid: 'ri.action.publish-governance-post';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-governance-post';

    signatures: publishGovernancePost.Signatures;
  };
  apiName: 'publishGovernancePost';
  type: 'action';
  unsanitizedApiName: 'publish-governance-post';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishGovernancePost: publishGovernancePost = {
  apiName: 'publishGovernancePost',
  type: 'action',
  unsanitizedApiName: 'publish-governance-post',
  osdkMetadata: $osdkMetadata,
};
