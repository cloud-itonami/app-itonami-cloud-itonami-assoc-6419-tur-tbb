export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6419-tur-tbb" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-64-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tbbindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6419TurTb" as const;
export const ONTOLOGY_DISPLAY_NAME = "TBB Industry Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for cataloging, tracking, and governing the self-regulatory rules and compliance facts published by Türkiye Bankalar Birliği (TBB) under ISIC 6419 monetary intermediation." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tbb-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TbbRegulatoryRule": "entityId",
  "MemberBank": "entityId",
  "ComplianceFact": "entityId",
  "AuditLedgerEntry": "entityId",
  "RuleRevision": "entityId",
  "IsicClassification": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-rule": {
    "objectType": "TbbRegulatoryRule",
    "primaryKey": "entityId"
  },
  "record-compliance-finding": {
    "objectType": "ComplianceFact",
    "primaryKey": "entityId"
  },
  "publish-rule-revision": {
    "objectType": "RuleRevision",
    "primaryKey": "entityId"
  },
  "seal-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "update-bank-compliance-status": {
    "objectType": "MemberBank",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
