import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeTaxAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentCode: {
      displayName: 'AssessmentCode';
      multiplicity: false;
      nullable: false;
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
    fiscalYear: {
      displayName: 'FiscalYear';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    taxableAmount: {
      displayName: 'TaxableAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    withholdingRate: {
      displayName: 'WithholdingRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Marks a tax assessment as finalized, locking it from further revision and triggering downstream withholding calculations.
   */
  export interface Params {
    readonly assessmentCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fiscalYear?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly taxableAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly withholdingRate: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a tax assessment as finalized, locking it from further revision and triggering downstream withholding calculations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeTaxAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeTaxAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a tax assessment as finalized, locking it from further revision and triggering downstream withholding calculations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assessmentCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [fiscalYear]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"double">} taxableAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} withholdingRate
 */
export interface finalizeTaxAssessment extends ActionDefinition<finalizeTaxAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeTaxAssessment';
    description: 'Marks a tax assessment as finalized, locking it from further revision and triggering downstream withholding calculations.';
    displayName: 'Finalize Tax Assessment';
    modifiedEntities: {
      TaxAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeTaxAssessment.ParamsDefinition;
    rid: 'ri.action.finalize-tax-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-tax-assessment';

    signatures: finalizeTaxAssessment.Signatures;
  };
  apiName: 'finalizeTaxAssessment';
  type: 'action';
  unsanitizedApiName: 'finalize-tax-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeTaxAssessment: finalizeTaxAssessment = {
  apiName: 'finalizeTaxAssessment',
  type: 'action',
  unsanitizedApiName: 'finalize-tax-assessment',
  osdkMetadata: $osdkMetadata,
};
