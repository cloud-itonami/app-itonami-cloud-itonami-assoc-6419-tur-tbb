import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objTbbRegulatoryRule = defineObject({
  apiName: "TbbRegulatoryRule",
  displayName: "TBB Regulatory Rule",
  pluralDisplayName: "TBB Regulatory Rules",
  description: "A self-regulatory rule or circular issued by Türkiye Bankalar Birliği governing member banks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    isActive: bool(),
    revisionCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberBank = defineObject({
  apiName: "MemberBank",
  displayName: "Member Bank",
  pluralDisplayName: "Member Banks",
  description: "A banking institution that is a member of Türkiye Bankalar Birliği.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bankName: str(),
    bankType: str(),
    membershipDate: ts(),
    isCompliant: bool(),
    totalAssets: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFact = defineObject({
  apiName: "ComplianceFact",
  displayName: "Compliance Fact",
  pluralDisplayName: "Compliance Facts",
  description: "An auditable fact record documenting a bank's compliance status against a specific TBB rule.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factSummary: str(),
    complianceStatus: str(),
    evidenceUrl: str(),
    verifiedAt: ts(),
    severityLevel: int(),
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
  description: "An immutable ledger entry recording a governance action or state change in the TBB rule catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRuleRevision = defineObject({
  apiName: "RuleRevision",
  displayName: "Rule Revision",
  pluralDisplayName: "Rule Revisions",
  description: "A specific revision or amendment of a TBB regulatory rule.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    revisionNumber: int(),
    changeDescription: str(),
    publishedAt: ts(),
    supersedesRevisionId: str(),
    isDraft: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIsicClassification = defineObject({
  apiName: "IsicClassification",
  displayName: "ISIC Classification",
  pluralDisplayName: "ISIC Classifications",
  description: "An ISIC (International Standard Industrial Classification) code entry used to categorize the banking domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isicCode: str(),
    isicDescription: str(),
    sectorLevel: int(),
    linkedAssociationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberBankComplianceFacts = defineLink({
  apiName: "memberBankComplianceFacts",
  one: {
    object: objMemberBank,
    metadata: {
      apiName: "complianceFacts",
      displayName: "complianceFacts",
      pluralDisplayName: "complianceFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFact,
    metadata: {
      apiName: "memberBank",
      displayName: "memberBank",
      pluralDisplayName: "memberBank",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulatoryRuleComplianceFacts = defineLink({
  apiName: "regulatoryRuleComplianceFacts",
  one: {
    object: objTbbRegulatoryRule,
    metadata: {
      apiName: "complianceFacts",
      displayName: "complianceFacts",
      pluralDisplayName: "complianceFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFact,
    metadata: {
      apiName: "regulatoryRule",
      displayName: "regulatoryRule",
      pluralDisplayName: "regulatoryRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulatoryRuleRevisions = defineLink({
  apiName: "regulatoryRuleRevisions",
  one: {
    object: objTbbRegulatoryRule,
    metadata: {
      apiName: "revisions",
      displayName: "revisions",
      pluralDisplayName: "revisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRuleRevision,
    metadata: {
      apiName: "regulatoryRule",
      displayName: "regulatoryRule",
      pluralDisplayName: "regulatoryRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerEntriesForBank = defineLink({
  apiName: "auditLedgerEntriesForBank",
  one: {
    object: objMemberBank,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "memberBank",
      displayName: "memberBank",
      pluralDisplayName: "memberBank",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIsicClassificationAssociations = defineLink({
  apiName: "isicClassificationAssociations",
  one: {
    object: objIsicClassification,
    metadata: {
      apiName: "associatedRules",
      displayName: "associatedRules",
      pluralDisplayName: "associatedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTbbRegulatoryRule,
    metadata: {
      apiName: "isicClassification",
      displayName: "isicClassification",
      pluralDisplayName: "isicClassification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterNewRule = defineCreateObjectAction({
  objectType: objTbbRegulatoryRule,
  apiName: "register-new-rule",
  displayName: "Register New Rule",
  description: "Registers a new TBB regulatory rule into the catalog with initial metadata and effective date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComplianceFinding = defineCreateObjectAction({
  objectType: objComplianceFact,
  apiName: "record-compliance-finding",
  displayName: "Record Compliance Finding",
  description: "Creates a new compliance fact linking a member bank to a specific regulatory rule with evidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factSummary: reqStr(),
    complianceStatus: reqStr(),
    evidenceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishRuleRevision = defineCreateObjectAction({
  objectType: objRuleRevision,
  apiName: "publish-rule-revision",
  displayName: "Publish Rule Revision",
  description: "Publishes a new revision of an existing regulatory rule, marking the prior revision as superseded.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    revisionNumber: reqInt(),
    changeDescription: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-entry",
  displayName: "Seal Audit Entry",
  description: "Marks an audit ledger entry as immutable, preventing further modification for regulatory transparency.",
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

export const actionUpdateBankComplianceStatus = defineCreateObjectAction({
  objectType: objMemberBank,
  apiName: "update-bank-compliance-status",
  displayName: "Update Bank Compliance Status",
  description: "Updates the overall compliance flag on a member bank based on the latest compliance facts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bankName: reqStr(),
    bankType: reqStr(),
    membershipDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
