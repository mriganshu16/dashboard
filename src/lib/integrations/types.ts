export type IntegrationHealth = {
  ok: boolean;
  message?: string;
  lastSync?: Date;
};

export interface IntegrationProvider {
  connect(startupId: string, oauthCode: string, userId: string): Promise<void>;
  health(startupId: string): Promise<IntegrationHealth>;
  sync?(startupId: string): Promise<void>;
}
