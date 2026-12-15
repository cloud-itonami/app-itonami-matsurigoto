import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeCredential {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    credentialType: {
      displayName: 'CredentialType';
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
    issuingAuthority: {
      displayName: 'IssuingAuthority';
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
    validFrom: {
      displayName: 'ValidFrom';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    validUntil: {
      displayName: 'ValidUntil';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Revokes an active credential grant, setting its active status to false and recording the revocation timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly credentialType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuingAuthority: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validFrom: ActionParam.PrimitiveType<'timestamp'>;

    readonly validUntil?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revokes an active credential grant, setting its active status to false and recording the revocation timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeCredential.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeCredential.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revokes an active credential grant, setting its active status to false and recording the revocation timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} credentialType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} issuingAuthority
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} validFrom
 * @param {ActionParam.PrimitiveType<"timestamp">} [validUntil]
 */
export interface revokeCredential extends ActionDefinition<revokeCredential.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeCredential';
    description: 'Revokes an active credential grant, setting its active status to false and recording the revocation timestamp.';
    displayName: 'Revoke Credential';
    modifiedEntities: {
      CredentialGrant: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeCredential.ParamsDefinition;
    rid: 'ri.action.revoke-credential';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-credential';

    signatures: revokeCredential.Signatures;
  };
  apiName: 'revokeCredential';
  type: 'action';
  unsanitizedApiName: 'revoke-credential';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeCredential: revokeCredential = {
  apiName: 'revokeCredential',
  type: 'action',
  unsanitizedApiName: 'revoke-credential',
  osdkMetadata: $osdkMetadata,
};
