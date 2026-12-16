<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-matsurigoto — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-matsurigoto-v1`
- **Display Name**: Matsurigoto Public Service Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `matsurigotoPublicServiceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `matsurigotoPublicServiceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `TaxAssessment` (PK: `entityId`) — A tax assessment record produced by the tax_collect module, representing a computed obligation under Japanese withholding or income tax procedures.
- `CivilRegistryEntry` (PK: `entityId`) — A vital record entry issued through the civil_registry module, conforming to the vitalRecord lexicon.
- `BenefitDisbursement` (PK: `entityId`) — A disbursement record from the benefit_disburse module, tracking public benefit payments to eligible recipients.
- `CredentialGrant` (PK: `entityId`) — A credential issuance record from the credential_issue module, representing a signed capability grant under the mesh-runtime key.
- `ServiceExecution` (PK: `entityId`) — An executed service slice record conforming to the serviceExecution lexicon, representing a completed public-service operation.
- `GovernancePost` (PK: `entityId`) — An authority-bearing governance post published by the matsurigoto actor, documenting statecraft history or procedural standards.
