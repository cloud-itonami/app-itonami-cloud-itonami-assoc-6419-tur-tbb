import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateBankComplianceStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bankName: {
      displayName: 'BankName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bankType: {
      displayName: 'BankType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    membershipDate: {
      displayName: 'MembershipDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalAssets: {
      displayName: 'TotalAssets';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Updates the overall compliance flag on a member bank based on the latest compliance facts.
   */
  export interface Params {
    readonly bankName: ActionParam.PrimitiveType<'string'>;

    readonly bankType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly membershipDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalAssets?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the overall compliance flag on a member bank based on the latest compliance facts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateBankComplianceStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateBankComplianceStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the overall compliance flag on a member bank based on the latest compliance facts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bankName
 * @param {ActionParam.PrimitiveType<"string">} bankType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} membershipDate
 * @param {ActionParam.PrimitiveType<"double">} [totalAssets]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateBankComplianceStatus extends ActionDefinition<updateBankComplianceStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateBankComplianceStatus';
    description: 'Updates the overall compliance flag on a member bank based on the latest compliance facts.';
    displayName: 'Update Bank Compliance Status';
    modifiedEntities: {
      MemberBank: {
        created: true;
        modified: false;
      };
    };
    parameters: updateBankComplianceStatus.ParamsDefinition;
    rid: 'ri.action.update-bank-compliance-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-bank-compliance-status';

    signatures: updateBankComplianceStatus.Signatures;
  };
  apiName: 'updateBankComplianceStatus';
  type: 'action';
  unsanitizedApiName: 'update-bank-compliance-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateBankComplianceStatus: updateBankComplianceStatus = {
  apiName: 'updateBankComplianceStatus',
  type: 'action',
  unsanitizedApiName: 'update-bank-compliance-status',
  osdkMetadata: $osdkMetadata,
};
