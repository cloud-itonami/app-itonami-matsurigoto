export const REPO_FULL_NAME = "cloud-itonami/app-itonami-matsurigoto" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-matsurigoto-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.matsurigotopublicservice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMatsurigoto" as const;
export const ONTOLOGY_DISPLAY_NAME = "Matsurigoto Public Service Ontology" as const;
export const ONTOLOGY_SUMMARY = "Government service execution ontology covering tax collection, civil registry, corporate registry, credential issuance, benefit disbursement, and social governance artifacts for the Itonami public-ser" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/matsurigoto-public-service-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TaxAssessment": "entityId",
  "CivilRegistryEntry": "entityId",
  "ServiceExecution": "entityId",
  "CredentialGrant": "entityId",
  "BenefitDisbursement": "entityId",
  "GovernancePost": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "finalize-tax-assessment": {
    "objectType": "TaxAssessment",
    "primaryKey": "entityId"
  },
  "verify-civil-entry": {
    "objectType": "CivilRegistryEntry",
    "primaryKey": "entityId"
  },
  "sign-service-execution": {
    "objectType": "ServiceExecution",
    "primaryKey": "entityId"
  },
  "revoke-credential": {
    "objectType": "CredentialGrant",
    "primaryKey": "entityId"
  },
  "reconcile-benefit-disbursement": {
    "objectType": "BenefitDisbursement",
    "primaryKey": "entityId"
  },
  "publish-governance-post": {
    "objectType": "GovernancePost",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
