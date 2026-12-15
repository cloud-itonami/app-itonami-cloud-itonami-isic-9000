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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9000 under ADR-2608130100 and ADR-0093.",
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

export const objProductionIntake = defineObject({
  apiName: "ProductionIntake",
  displayName: "Production Intake",
  pluralDisplayName: "Production Intakes",
  description: "A submitted production request for creative, arts or entertainment activity under ISIC Rev.5 9000.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    genre: str(),
    submittedAt: ts(),
    status: str(),
    budgetEstimate: dbl(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "Assessment of regulatory and jurisdictional requirements applicable to a production.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regionCode: str(),
    regulatoryBody: str(),
    complianceScore: dbl(),
    assessedAt: ts(),
    requiresPermit: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRightsClearance = defineObject({
  apiName: "RightsClearance",
  displayName: "Rights Clearance",
  pluralDisplayName: "Rights Clearances",
  description: "Screening record for intellectual property and usage rights associated with a production.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workTitle: str(),
    rightsHolder: str(),
    licenseType: str(),
    clearedAt: ts(),
    isCleared: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionRelease = defineObject({
  apiName: "ProductionRelease",
  displayName: "Production Release",
  pluralDisplayName: "Production Releases",
  description: "Final release record for a completed creative, arts or entertainment production.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    releaseTitle: str(),
    releaseDate: ts(),
    distributionChannels: str(),
    revenueEstimate: dbl(),
    isReleased: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCulturalAccessRecord = defineObject({
  apiName: "CulturalAccessRecord",
  displayName: "Cultural Access Record",
  pluralDisplayName: "Cultural Access Records",
  description: "Record tracking public or community access to a released creative work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    accessMode: str(),
    accessCount: int(),
    lastAccessedAt: ts(),
    isPubliclyAccessible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceAuditEntry = defineObject({
  apiName: "GovernanceAuditEntry",
  displayName: "Governance Audit Entry",
  pluralDisplayName: "Governance Audit Entrys",
  description: "Immutable audit ledger entry recording governance decisions and actions within the production pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProductionIntakeHasJurisdictionAssessment = defineLink({
  apiName: "productionIntakeHasJurisdictionAssessment",
  one: {
    object: objProductionIntake,
    metadata: {
      apiName: "jurisdictionAssessments",
      displayName: "jurisdictionAssessments",
      pluralDisplayName: "jurisdictionAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "productionIntake",
      displayName: "productionIntake",
      pluralDisplayName: "productionIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductionIntakeHasRightsClearance = defineLink({
  apiName: "productionIntakeHasRightsClearance",
  one: {
    object: objProductionIntake,
    metadata: {
      apiName: "rightsClearances",
      displayName: "rightsClearances",
      pluralDisplayName: "rightsClearances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRightsClearance,
    metadata: {
      apiName: "productionIntake",
      displayName: "productionIntake",
      pluralDisplayName: "productionIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductionIntakeHasProductionRelease = defineLink({
  apiName: "productionIntakeHasProductionRelease",
  one: {
    object: objProductionIntake,
    metadata: {
      apiName: "productionReleases",
      displayName: "productionReleases",
      pluralDisplayName: "productionReleases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionRelease,
    metadata: {
      apiName: "productionIntake",
      displayName: "productionIntake",
      pluralDisplayName: "productionIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductionReleaseHasCulturalAccessRecord = defineLink({
  apiName: "productionReleaseHasCulturalAccessRecord",
  one: {
    object: objProductionRelease,
    metadata: {
      apiName: "culturalAccessRecords",
      displayName: "culturalAccessRecords",
      pluralDisplayName: "culturalAccessRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCulturalAccessRecord,
    metadata: {
      apiName: "productionRelease",
      displayName: "productionRelease",
      pluralDisplayName: "productionRelease",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceAuditEntryReferencesProductionIntake = defineLink({
  apiName: "governanceAuditEntryReferencesProductionIntake",
  one: {
    object: objGovernanceAuditEntry,
    metadata: {
      apiName: "referencedProductionIntakes",
      displayName: "referencedProductionIntakes",
      pluralDisplayName: "referencedProductionIntakes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionIntake,
    metadata: {
      apiName: "governanceAuditEntry",
      displayName: "governanceAuditEntry",
      pluralDisplayName: "governanceAuditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitProductionIntake = defineCreateObjectAction({
  objectType: objProductionIntake,
  apiName: "submit-production-intake",
  displayName: "Submit Production Intake",
  description: "Creates a new production intake record and initiates the jurisdiction assessment workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    genre: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveJurisdictionAssessment = defineCreateObjectAction({
  objectType: objJurisdictionAssessment,
  apiName: "approve-jurisdiction-assessment",
  displayName: "Approve Jurisdiction Assessment",
  description: "Marks a jurisdiction assessment as approved and advances the associated production intake.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regionCode: reqStr(),
    regulatoryBody: reqStr(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGrantRightsClearance = defineCreateObjectAction({
  objectType: objRightsClearance,
  apiName: "grant-rights-clearance",
  displayName: "Grant Rights Clearance",
  description: "Records a rights clearance decision and updates the clearance status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workTitle: reqStr(),
    rightsHolder: reqStr(),
    licenseType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueProductionRelease = defineCreateObjectAction({
  objectType: objProductionRelease,
  apiName: "issue-production-release",
  displayName: "Issue Production Release",
  description: "Finalizes and issues a production release after all prerequisites are satisfied.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    releaseTitle: reqStr(),
    releaseDate: reqTs(),
    distributionChannels: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCulturalAccessEvent = defineCreateObjectAction({
  objectType: objCulturalAccessRecord,
  apiName: "record-cultural-access-event",
  displayName: "Record Cultural Access Event",
  description: "Logs a new access event against a cultural access record and increments the access count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    accessMode: reqStr(),
    accessCount: reqInt(),
    lastAccessedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendGovernanceAuditEntry = defineCreateObjectAction({
  objectType: objGovernanceAuditEntry,
  apiName: "append-governance-audit-entry",
  displayName: "Append Governance Audit Entry",
  description: "Appends an immutable audit entry to the governance ledger for traceability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
