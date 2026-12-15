import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleReviewAppointment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedOfficer: {
      displayName: 'AssignedOfficer';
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
    durationMinutes: {
      displayName: 'DurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    rescheduleCount: {
      displayName: 'RescheduleCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    scheduledTime: {
      displayName: 'ScheduledTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Creates or updates a review appointment linked to a filing record, coordinating with the assigned regulatory officer's availability.
   */
  export interface Params {
    readonly assignedOfficer: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly rescheduleCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly scheduledTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a review appointment linked to a filing record, coordinating with the assigned regulatory officer's availability.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleReviewAppointment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleReviewAppointment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a review appointment linked to a filing record, coordinating with the assigned regulatory officer's availability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assignedOfficer
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} durationMinutes
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"integer">} [rescheduleCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledTime
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleReviewAppointment extends ActionDefinition<scheduleReviewAppointment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleReviewAppointment';
    description: "Creates or updates a review appointment linked to a filing record, coordinating with the assigned regulatory officer's availability.";
    displayName: 'Schedule Review Appointment';
    modifiedEntities: {
      ReviewAppointment: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleReviewAppointment.ParamsDefinition;
    rid: 'ri.action.schedule-review-appointment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-review-appointment';

    signatures: scheduleReviewAppointment.Signatures;
  };
  apiName: 'scheduleReviewAppointment';
  type: 'action';
  unsanitizedApiName: 'schedule-review-appointment';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleReviewAppointment: scheduleReviewAppointment = {
  apiName: 'scheduleReviewAppointment',
  type: 'action',
  unsanitizedApiName: 'schedule-review-appointment',
  osdkMetadata: $osdkMetadata,
};
