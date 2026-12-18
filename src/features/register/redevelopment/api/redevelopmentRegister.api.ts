export const RedevelopmernMainRegistrationApi = {

    RedevelopmentMain_Register: "/rebuild/project-redevelopment/register",
    PULL_EMPLOYEE: "/rebuild/employee"

} as const;

export type RedevelopmentMainRegistrationApiKeys = keyof typeof RedevelopmernMainRegistrationApi;