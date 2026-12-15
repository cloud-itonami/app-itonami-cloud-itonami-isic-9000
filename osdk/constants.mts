export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9000" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-900-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.creativeartsentertainment9000" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9000" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 9000 Creative Arts & Entertainment Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for creative, arts and entertainment activities covering production intake, jurisdiction assessment, rights-clearance screening and production release workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/creative-arts-entertainment-9000-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionIntake": "entityId",
  "JurisdictionAssessment": "entityId",
  "RightsClearance": "entityId",
  "ProductionRelease": "entityId",
  "CulturalAccessRecord": "entityId",
  "GovernanceAuditEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-production-intake": {
    "objectType": "ProductionIntake",
    "primaryKey": "entityId"
  },
  "approve-jurisdiction-assessment": {
    "objectType": "JurisdictionAssessment",
    "primaryKey": "entityId"
  },
  "grant-rights-clearance": {
    "objectType": "RightsClearance",
    "primaryKey": "entityId"
  },
  "issue-production-release": {
    "objectType": "ProductionRelease",
    "primaryKey": "entityId"
  },
  "record-cultural-access-event": {
    "objectType": "CulturalAccessRecord",
    "primaryKey": "entityId"
  },
  "append-governance-audit-entry": {
    "objectType": "GovernanceAuditEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
