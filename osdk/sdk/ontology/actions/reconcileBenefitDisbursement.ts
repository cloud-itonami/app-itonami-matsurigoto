import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reconcileBenefitDisbursement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    benefitProgramCode: {
      displayName: 'BenefitProgramCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    disbursedAt: {
      displayName: 'DisbursedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    disbursementAmount: {
      displayName: 'DisbursementAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isReconciled: {
      displayName: 'IsReconciled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reconciliationDigest: {
      displayName: 'ReconciliationDigest';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
  };

  /**
   * Reconciles a benefit disbursement against the ledger, confirming the amount and marking it as settled.
   */
  export interface Params {
    readonly benefitProgramCode: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disbursedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly disbursementAmount: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReconciled: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly reconciliationDigest?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reconciles a benefit disbursement against the ledger, confirming the amount and marking it as settled.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reconcileBenefitDisbursement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reconcileBenefitDisbursement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reconciles a benefit disbursement against the ledger, confirming the amount and marking it as settled.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} benefitProgramCode
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [disbursedAt]
 * @param {ActionParam.PrimitiveType<"double">} disbursementAmount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isReconciled
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [reconciliationDigest]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reconcileBenefitDisbursement extends ActionDefinition<reconcileBenefitDisbursement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reconcileBenefitDisbursement';
    description: 'Reconciles a benefit disbursement against the ledger, confirming the amount and marking it as settled.';
    displayName: 'Reconcile Benefit Disbursement';
    modifiedEntities: {
      BenefitDisbursement: {
        created: true;
        modified: false;
      };
    };
    parameters: reconcileBenefitDisbursement.ParamsDefinition;
    rid: 'ri.action.reconcile-benefit-disbursement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reconcile-benefit-disbursement';

    signatures: reconcileBenefitDisbursement.Signatures;
  };
  apiName: 'reconcileBenefitDisbursement';
  type: 'action';
  unsanitizedApiName: 'reconcile-benefit-disbursement';
  osdkMetadata: typeof $osdkMetadata;
}

export const reconcileBenefitDisbursement: reconcileBenefitDisbursement = {
  apiName: 'reconcileBenefitDisbursement',
  type: 'action',
  unsanitizedApiName: 'reconcile-benefit-disbursement',
  osdkMetadata: $osdkMetadata,
};
