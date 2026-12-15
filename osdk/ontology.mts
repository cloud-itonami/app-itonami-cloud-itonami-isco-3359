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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3359 under ADR-2608130100 and ADR-0093.",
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

export const objFilingRecord = defineObject({
  apiName: "FilingRecord",
  displayName: "Filing Record",
  pluralDisplayName: "Filing Records",
  description: "A regulatory filing or inspection-status record managed by the coordination practice, tracking submission lifecycle from intake through disposition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filingReference: str(),
    submissionDate: ts(),
    status: str(),
    inspectionCount: int(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReviewAppointment = defineObject({
  apiName: "ReviewAppointment",
  displayName: "Review Appointment",
  pluralDisplayName: "Review Appointments",
  description: "A scheduled review or inspection appointment linked to a filing record, managed by the coordination robot's scheduling logic.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduledTime: ts(),
    durationMinutes: int(),
    assignedOfficer: str(),
    isConfirmed: bool(),
    rescheduleCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentProcurement = defineObject({
  apiName: "EquipmentProcurement",
  displayName: "Equipment Procurement",
  pluralDisplayName: "Equipment Procurements",
  description: "An office or inspection-equipment procurement request tracked through the coordination practice's purchasing workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemDescription: str(),
    estimatedCost: dbl(),
    procurementDate: ts(),
    isApproved: bool(),
    vendorName: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDirective = defineObject({
  apiName: "GovernorDirective",
  displayName: "Governor Directive",
  pluralDisplayName: "Governor Directives",
  description: "A governance directive issued by the regfiling-governor to control actor behavior, enforce policy boundaries, or authorize operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    directiveText: str(),
    issuedAt: ts(),
    severity: str(),
    isActive: bool(),
    expiryDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit trail entry recording actions taken by the coordination actor, ensuring public accountability and transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorIdentity: str(),
    occurredAt: ts(),
    payloadHash: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryOffice = defineObject({
  apiName: "RegulatoryOffice",
  displayName: "Regulatory Office",
  pluralDisplayName: "Regulatory Offices",
  description: "A government regulatory office that the coordination practice serves, representing the organizational unit for which filings and inspections are managed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    officeName: str(),
    jurisdictionCode: str(),
    establishedDate: ts(),
    activeFilingCount: int(),
    isAutomated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFilingHasReviewAppointment = defineLink({
  apiName: "filingHasReviewAppointment",
  one: {
    object: objFilingRecord,
    metadata: {
      apiName: "reviewAppointments",
      displayName: "reviewAppointments",
      pluralDisplayName: "reviewAppointments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReviewAppointment,
    metadata: {
      apiName: "filingRecord",
      displayName: "filingRecord",
      pluralDisplayName: "filingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFilingRequiresProcurement = defineLink({
  apiName: "filingRequiresProcurement",
  one: {
    object: objFilingRecord,
    metadata: {
      apiName: "procurements",
      displayName: "procurements",
      pluralDisplayName: "procurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentProcurement,
    metadata: {
      apiName: "filingRecord",
      displayName: "filingRecord",
      pluralDisplayName: "filingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorIssuedDirective = defineLink({
  apiName: "governorIssuedDirective",
  one: {
    object: objGovernorDirective,
    metadata: {
      apiName: "governedFilings",
      displayName: "governedFilings",
      pluralDisplayName: "governedFilings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingRecord,
    metadata: {
      apiName: "governingDirective",
      displayName: "governingDirective",
      pluralDisplayName: "governingDirective",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryForFiling = defineLink({
  apiName: "auditEntryForFiling",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditedFilings",
      displayName: "auditedFilings",
      pluralDisplayName: "auditedFilings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingRecord,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOfficeManagesFiling = defineLink({
  apiName: "officeManagesFiling",
  one: {
    object: objRegulatoryOffice,
    metadata: {
      apiName: "managedFilings",
      displayName: "managedFilings",
      pluralDisplayName: "managedFilings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingRecord,
    metadata: {
      apiName: "regulatoryOffice",
      displayName: "regulatoryOffice",
      pluralDisplayName: "regulatoryOffice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitFilingRecord = defineCreateObjectAction({
  objectType: objFilingRecord,
  apiName: "submit-filing-record",
  displayName: "Submit Filing Record",
  description: "Creates a new filing record and initiates the intake process for a regulatory submission, logging the action to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filingReference: reqStr(),
    submissionDate: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleReviewAppointment = defineCreateObjectAction({
  objectType: objReviewAppointment,
  apiName: "schedule-review-appointment",
  displayName: "Schedule Review Appointment",
  description: "Creates or updates a review appointment linked to a filing record, coordinating with the assigned regulatory officer's availability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduledTime: reqTs(),
    durationMinutes: reqInt(),
    assignedOfficer: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateEquipmentProcurement = defineCreateObjectAction({
  objectType: objEquipmentProcurement,
  apiName: "initiate-equipment-procurement",
  displayName: "Initiate Equipment Procurement",
  description: "Creates a new equipment procurement request for office or inspection supplies needed to support filing operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemDescription: reqStr(),
    estimatedCost: reqDbl(),
    procurementDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDirective = defineCreateObjectAction({
  objectType: objGovernorDirective,
  apiName: "approve-governor-directive",
  displayName: "Approve Governor Directive",
  description: "Marks a governor directive as active or updates its status, enforcing governance policy boundaries on the coordination actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    directiveText: reqStr(),
    issuedAt: reqTs(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-ledger-entry",
  displayName: "Record Audit Ledger Entry",
  description: "Appends an immutable entry to the audit ledger, capturing the actor identity, action type, and payload hash for public accountability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorIdentity: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterRegulatoryOffice = defineCreateObjectAction({
  objectType: objRegulatoryOffice,
  apiName: "register-regulatory-office",
  displayName: "Register Regulatory Office",
  description: "Registers a new government regulatory office in the coordination practice's scope, establishing the organizational boundary for filing management.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    officeName: reqStr(),
    jurisdictionCode: reqStr(),
    establishedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
