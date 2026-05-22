export const PlatformRole = {
  PLATFORM_ADMIN: "PLATFORM_ADMIN",
  USER: "USER",
} as const;
export type PlatformRole = (typeof PlatformRole)[keyof typeof PlatformRole];

export const OrgRole = {
  OWNER: "OWNER",
  ADMIN: "ADMIN",
  MEMBER: "MEMBER",
} as const;
export type OrgRole = (typeof OrgRole)[keyof typeof OrgRole];

export const StartupRole = {
  OWNER: "OWNER",
  LEAD: "LEAD",
  MEMBER: "MEMBER",
} as const;
export type StartupRole = (typeof StartupRole)[keyof typeof StartupRole];

export const IntegrationType = {
  JIRA: "JIRA",
  GITHUB: "GITHUB",
  DISCORD: "DISCORD",
} as const;
export type IntegrationType = (typeof IntegrationType)[keyof typeof IntegrationType];

export const IntegrationStatus = {
  CONNECTED: "CONNECTED",
  DEGRADED: "DEGRADED",
  DISCONNECTED: "DISCONNECTED",
} as const;
export type IntegrationStatus = (typeof IntegrationStatus)[keyof typeof IntegrationStatus];

export const StandupStatus = {
  DRAFT: "DRAFT",
  SUBMITTED: "SUBMITTED",
  LATE: "LATE",
  MISSED: "MISSED",
} as const;
export type StandupStatus = (typeof StandupStatus)[keyof typeof StandupStatus];

export const PresenceStatus = {
  AVAILABLE: "AVAILABLE",
  IN_CALL: "IN_CALL",
  OFFLINE: "OFFLINE",
  AWAY: "AWAY",
} as const;
export type PresenceStatus = (typeof PresenceStatus)[keyof typeof PresenceStatus];
