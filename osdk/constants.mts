export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3359" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-335-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.regulatoryfilingcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3359" as const;
export const ONTOLOGY_DISPLAY_NAME = "Regulatory Filing Coordination Practice" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a governor-gated, robotics-driven regulatory-filing coordination practice that manages inspection records, review scheduling, and equipment procurement for government regulatory offices." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/regulatory-filing-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FilingRecord": "entityId",
  "ReviewAppointment": "entityId",
  "EquipmentProcurement": "entityId",
  "GovernorDirective": "entityId",
  "AuditLedgerEntry": "entityId",
  "RegulatoryOffice": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-filing-record": {
    "objectType": "FilingRecord",
    "primaryKey": "entityId"
  },
  "schedule-review-appointment": {
    "objectType": "ReviewAppointment",
    "primaryKey": "entityId"
  },
  "initiate-equipment-procurement": {
    "objectType": "EquipmentProcurement",
    "primaryKey": "entityId"
  },
  "approve-governor-directive": {
    "objectType": "GovernorDirective",
    "primaryKey": "entityId"
  },
  "record-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "register-regulatory-office": {
    "objectType": "RegulatoryOffice",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
