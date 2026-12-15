import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-matsurigoto under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTaxAssessment = defineObject({
  apiName: "TaxAssessment",
  displayName: "Tax Assessment",
  pluralDisplayName: "Tax Assessments",
  description: "A tax assessment record produced by the tax_assess module, representing a calculated obligation under Japanese withholding or income tax procedures.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentCode: str(),
    taxableAmount: dbl(),
    withholdingRate: dbl(),
    fiscalYear: int(),
    isFinalized: bool(),
    issuedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCivilRegistryEntry = defineObject({
  apiName: "CivilRegistryEntry",
  displayName: "Civil Registry Entry",
  pluralDisplayName: "Civil Registry Entrys",
  description: "A vital record entry managed by the civil_registry module, covering birth, death, marriage, and other civil status events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordType: str(),
    registrationDate: ts(),
    jurisdictionCode: str(),
    isVerified: bool(),
    certificateCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceExecution = defineObject({
  apiName: "ServiceExecution",
  displayName: "Service Execution",
  pluralDisplayName: "Service Executions",
  description: "An executed service slice representing a completed government service operation, signed and emitted as an authority-bearing artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    executionTopic: str(),
    moduleRef: str(),
    isSigned: bool(),
    executedAt: ts(),
    durationMs: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCredentialGrant = defineObject({
  apiName: "CredentialGrant",
  displayName: "Credential Grant",
  pluralDisplayName: "Credential Grants",
  description: "A credential issuance record produced by the credential_issue module, representing an official authorization or certification granted to an entity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    credentialType: str(),
    issuingAuthority: str(),
    validFrom: ts(),
    validUntil: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBenefitDisbursement = defineObject({
  apiName: "BenefitDisbursement",
  displayName: "Benefit Disbursement",
  pluralDisplayName: "Benefit Disbursements",
  description: "A benefit payment record produced by the benefit_disburse module, representing a government disbursement to a recipient.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    benefitProgram: str(),
    disbursementAmount: dbl(),
    paymentMethod: str(),
    disbursedAt: ts(),
    isReconciled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernancePost = defineObject({
  apiName: "GovernancePost",
  displayName: "Governance Post",
  pluralDisplayName: "Governance Posts",
  description: "An authority-bearing social post emitted by the matsurigoto actor, documenting statecraft history or procedural standards for transparent public governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postContent: str(),
    isSigned: bool(),
    publishedAt: ts(),
    voteWeight: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTaxAssessmentForExecution = defineLink({
  apiName: "taxAssessmentForExecution",
  one: {
    object: objTaxAssessment,
    metadata: {
      apiName: "executions",
      displayName: "executions",
      pluralDisplayName: "executions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceExecution,
    metadata: {
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCivilEntryForCredential = defineLink({
  apiName: "civilEntryForCredential",
  one: {
    object: objCivilRegistryEntry,
    metadata: {
      apiName: "credentials",
      displayName: "credentials",
      pluralDisplayName: "credentials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCredentialGrant,
    metadata: {
      apiName: "sourceEntry",
      displayName: "sourceEntry",
      pluralDisplayName: "sourceEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExecutionProducedBenefit = defineLink({
  apiName: "executionProducedBenefit",
  one: {
    object: objServiceExecution,
    metadata: {
      apiName: "disbursements",
      displayName: "disbursements",
      pluralDisplayName: "disbursements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBenefitDisbursement,
    metadata: {
      apiName: "execution",
      displayName: "execution",
      pluralDisplayName: "execution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExecutionDocumentedInPost = defineLink({
  apiName: "executionDocumentedInPost",
  one: {
    object: objServiceExecution,
    metadata: {
      apiName: "posts",
      displayName: "posts",
      pluralDisplayName: "posts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernancePost,
    metadata: {
      apiName: "execution",
      displayName: "execution",
      pluralDisplayName: "execution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCredentialAuthorizesDisbursement = defineLink({
  apiName: "credentialAuthorizesDisbursement",
  one: {
    object: objCredentialGrant,
    metadata: {
      apiName: "disbursements",
      displayName: "disbursements",
      pluralDisplayName: "disbursements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBenefitDisbursement,
    metadata: {
      apiName: "authorizingCredential",
      displayName: "authorizingCredential",
      pluralDisplayName: "authorizingCredential",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionFinalizeTaxAssessment = defineCreateObjectAction({
  objectType: objTaxAssessment,
  apiName: "finalize-tax-assessment",
  displayName: "Finalize Tax Assessment",
  description: "Marks a tax assessment as finalized, locking it from further revision and triggering downstream withholding calculations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentCode: reqStr(),
    taxableAmount: reqDbl(),
    withholdingRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCivilEntry = defineCreateObjectAction({
  objectType: objCivilRegistryEntry,
  apiName: "verify-civil-entry",
  displayName: "Verify Civil Registry Entry",
  description: "Verifies a civil registry entry against source documents and marks it as confirmed for certificate issuance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordType: reqStr(),
    registrationDate: reqTs(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSignServiceExecution = defineCreateObjectAction({
  objectType: objServiceExecution,
  apiName: "sign-service-execution",
  displayName: "Sign Service Execution",
  description: "Applies a mesh-runtime signature to a service execution artifact, making it authority-bearing for publication.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    executionTopic: reqStr(),
    moduleRef: reqStr(),
    isSigned: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeCredential = defineCreateObjectAction({
  objectType: objCredentialGrant,
  apiName: "revoke-credential",
  displayName: "Revoke Credential",
  description: "Revokes an active credential grant, setting its active status to false and recording the revocation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    credentialType: reqStr(),
    issuingAuthority: reqStr(),
    validFrom: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileBenefitDisbursement = defineCreateObjectAction({
  objectType: objBenefitDisbursement,
  apiName: "reconcile-benefit-disbursement",
  displayName: "Reconcile Benefit Disbursement",
  description: "Reconciles a benefit disbursement against payment records and marks it as confirmed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    benefitProgram: reqStr(),
    disbursementAmount: reqDbl(),
    paymentMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishGovernancePost = defineCreateObjectAction({
  objectType: objGovernancePost,
  apiName: "publish-governance-post",
  displayName: "Publish Governance Post",
  description: "Publishes a signed governance post to the mesh for transparent public statecraft documentation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postContent: reqStr(),
    isSigned: reqBool(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
