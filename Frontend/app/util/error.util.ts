import { t } from "i18next";

type ErrorDetails = Record<string, unknown>;

// Exact backend messages (see Backend/Utils/MemberErrorMessages.cs) mapped to a
// translated, user-friendly toast message instead of the raw backend text.
const KNOWN_ERROR_TRANSLATION_KEYS: Record<string, string> = {
  "An account with this email address already exists.":
    "email_already_registered",
  "An account with this student number already exists.":
    "student_number_already_registered",
  "Member is already enrolled in this group for the specified year.":
    "member_already_enrolled_in_group",
  "There is already a pending membership payment. Please finish that one or come back later.":
    "pending_membership_payment",
  "There is already a pending begunstiger payment. Please finish that one or come back later.":
    "pending_begunstiger_payment",
  "There is already a pending payment. Please finish that one or come back later.":
    "pending_payment",
  // Activity enrollments (see Backend/Validators/EnrollmentValidator.cs and EnrollmentService.cs)
  "Member does not have a paid membership payment.":
    "enrollment_error_no_paid_membership",
  "Member is suspended and cannot enroll in activities.":
    "enrollment_error_member_suspended",
  "Member is already enrolled (or on waiting list).":
    "enrollment_error_already_enrolled",
  "Member does not meet the age requirement for this activity.":
    "enrollment_error_age_requirement",
  "Missing mandatory answers.": "enrollment_error_missing_answers",
  "Invalid specification question(s).": "enrollment_error_invalid_questions",
  "Cannot answer or change this question after its answer deadline has passed.":
    "enrollment_error_answer_deadline_passed",
  "Cannot modify this specification answer after its answer deadline has passed.":
    "enrollment_error_answer_deadline_passed",
  "Activity is not visible for enrollment.":
    "enrollment_error_activity_not_visible",
  "Activity is not open for enrollment.": "enrollment_error_not_open",
  "Enrollment deadline has passed.":
    "enrollment_error_enrollment_deadline_passed",
  "Activity has already started.": "enrollment_error_activity_started",
  "Unenrollment deadline has passed.":
    "enrollment_error_unenrollment_deadline_passed",
  "Activity not found.": "enrollment_error_activity_not_found",
  "Enrollment not found.": "enrollment_error_enrollment_not_found",
  "Member not found.": "enrollment_error_member_not_found",
};

const getValidationErrorMessage = (errors: unknown): string | undefined => {
  if (!errors || typeof errors !== "object") return undefined;
  for (const [key, value] of Object.entries(errors as ErrorDetails)) {
    if (Array.isArray(value)) {
      const message = value.find(
        (entry) => typeof entry === "string" && entry.trim(),
      );
      if (message) return key ? `${key}: ${message}` : message;
      continue;
    }
    if (typeof value === "string" && value.trim()) {
      return key ? `${key}: ${value.trim()}` : value.trim();
    }
  }
  return undefined;
};

const getStringValue = (value: unknown): string | undefined => {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
};

export const getErrorMessage = (error: unknown): string | undefined => {
  if (typeof error === "string") return getStringValue(error);
  if (error instanceof Error) return getStringValue(error.message);
  if (!error || typeof error !== "object") return undefined;

  const details = error as ErrorDetails;
  return (
    getValidationErrorMessage(details.errors) ??
    getStringValue(details.detail) ??
    getStringValue(details.title) ??
    getStringValue(details.message) ??
    getStringValue(details.error)
  );
};

export const appendErrorMessage = (
  baseMessage: string,
  error?: unknown,
): string => {
  const errorMessage = getErrorMessage(error);
  return errorMessage ? `${baseMessage}: ${errorMessage}` : baseMessage;
};

/**
 * Like {@link appendErrorMessage}, but swaps known backend error messages for a
 * translated, user-friendly message instead of appending the raw backend text.
 */
export const getFriendlyErrorMessage = (
  baseMessage: string,
  error?: unknown,
): string => {
  const errorMessage = getErrorMessage(error);
  const translationKey = errorMessage
    ? KNOWN_ERROR_TRANSLATION_KEYS[errorMessage]
    : undefined;
  return translationKey
    ? t(translationKey)
    : appendErrorMessage(baseMessage, error);
};
