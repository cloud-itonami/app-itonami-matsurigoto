import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTaxAssessment = defineObject({
  apiName: "TaxAssessment",
  displayName: "Tax Assessment",
  pluralDisplayName: "Tax Assessments",
  description: "A tax assessment record produced by the tax_collect module, representing a computed obligation under Japanese withholding or income tax procedures.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentPeriod: str(),
    taxableAmount: dbl(),
    withholdingRate: dbl(),
    isFinalized: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCivilRegistryEntry = defineObject({
  apiName: "CivilRegistryEntry",
  displayName: "Civil Registry Entry",
  pluralDisplayName: "Civil Registry Entrys",
  description: "A vital record entry issued through the civil_registry module, conforming to the vitalRecord lexicon.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryType: str(),
    jurisdictionCode: str(),
    isVerified: bool(),
    verificationDigest: str(),
    issuedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBenefitDisbursement = defineObject({
  apiName: "BenefitDisbursement",
  displayName: "Benefit Disbursement",
  pluralDisplayName: "Benefit Disbursements",
  description: "A disbursement record from the benefit_disburse module, tracking public benefit payments to eligible recipients.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    benefitProgramCode: str(),
    disbursementAmount: dbl(),
    isReconciled: bool(),
    reconciliationDigest: str(),
    disbursedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCredentialGrant = defineObject({
  apiName: "CredentialGrant",
  displayName: "Credential Grant",
  pluralDisplayName: "Credential Grants",
  description: "A credential issuance record from the credential_issue module, representing a signed capability grant under the mesh-runtime key.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    credentialType: str(),
    grantedSubject: str(),
    isRevoked: bool(),
    signatureDigest: str(),
    grantedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceExecution = defineObject({
  apiName: "ServiceExecution",
  displayName: "Service Execution",
  pluralDisplayName: "Service Executions",
  description: "An executed service slice record conforming to the serviceExecution lexicon, representing a completed public-service operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceProcedureCode: str(),
    isSigned: bool(),
    executionDigest: str(),
    executedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernancePost = defineObject({
  apiName: "GovernancePost",
  displayName: "Governance Post",
  pluralDisplayName: "Governance Posts",
  description: "An authority-bearing governance post published by the matsurigoto actor, documenting statecraft history or procedural standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postCategory: str(),
    isPublished: bool(),
    publicationDigest: str(),
    publishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkServiceExecutionProducesDisbursement = defineLink({
  apiName: "serviceExecutionProducesDisbursement",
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

export const linkCredentialGrantAuthorizesExecution = defineLink({
  apiName: "credentialGrantAuthorizesExecution",
  one: {
    object: objCredentialGrant,
    metadata: {
      apiName: "authorizedExecutions",
      displayName: "authorizedExecutions",
      pluralDisplayName: "authorizedExecutions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceExecution,
    metadata: {
      apiName: "grant",
      displayName: "grant",
      pluralDisplayName: "grant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServiceExecutionDocumentsEntry = defineLink({
  apiName: "serviceExecutionDocumentsEntry",
  one: {
    object: objServiceExecution,
    metadata: {
      apiName: "documentedEntries",
      displayName: "documentedEntries",
      pluralDisplayName: "documentedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCivilRegistryEntry,
    metadata: {
      apiName: "execution",
      displayName: "execution",
      pluralDisplayName: "execution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernancePostRecordsExecution = defineLink({
  apiName: "governancePostRecordsExecution",
  one: {
    object: objGovernancePost,
    metadata: {
      apiName: "recordedExecutions",
      displayName: "recordedExecutions",
      pluralDisplayName: "recordedExecutions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceExecution,
    metadata: {
      apiName: "post",
      displayName: "post",
      pluralDisplayName: "post",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "matsurigotoPublicServiceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "matsurigotoPublicServiceGovernedRecords",
      displayName: "matsurigotoPublicServiceGovernedRecords",
      pluralDisplayName: "matsurigotoPublicServiceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxAssessment,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "matsurigotoPublicServiceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "matsurigotoPublicServiceDomainItems",
      displayName: "matsurigotoPublicServiceDomainItems",
      pluralDisplayName: "matsurigotoPublicServiceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxAssessment,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionFinalizeTaxAssessment = defineCreateObjectAction({
  objectType: objTaxAssessment,
  apiName: "finalize-tax-assessment",
  displayName: "Finalize Tax Assessment",
  description: "Locks a tax assessment record, computing its validation digest and marking it as final for downstream execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentPeriod: reqStr(),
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
  displayName: "Verify Civil Entry",
  description: "Verifies a civil registry entry against the issuing authority, producing a verification digest attestation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryType: reqStr(),
    jurisdictionCode: reqStr(),
    isVerified: reqBool(),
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
  description: "Reconciles a benefit disbursement against the ledger, confirming the amount and marking it as settled.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    benefitProgramCode: reqStr(),
    disbursementAmount: reqDbl(),
    isReconciled: reqBool(),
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
  description: "Revokes an active credential grant, invalidating the associated signing capability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    credentialType: reqStr(),
    grantedSubject: reqStr(),
    isRevoked: reqBool(),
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
  description: "Cryptographically signs a service execution record using the actor's mesh-runtime key.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serviceProcedureCode: reqStr(),
    isSigned: reqBool(),
    executionDigest: reqStr(),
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
  description: "Publishes a governance post on-chain, making the statecraft history or procedure standard publicly transparent.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postCategory: reqStr(),
    isPublished: reqBool(),
    publicationDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
