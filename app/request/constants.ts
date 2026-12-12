
export const MAX_LOAN_DAYS = 14;

/** Form-level error messages shown on request equipment form. */
export const FORM_ERROR_MESSAGES = {
    requiredFields:     "Please fill in all required fields.",
    invalidEmail:       "Please enter a valid email address.",
    endDateBeforeStart: "Please enter a end date that occurs after the start date.",
    startDateInPast:    "Please enter a start date that isn't in the past.",
    loanTooLong:        `Equipment can be borrowed for a maximum of ${MAX_LOAN_DAYS} days.`,
} as const;


export const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
