export type ToolRiskLevel = "read_only" | "draft" | "sensitive";
export type Domain = "payments" | "fraud" | "kyc" | "support";

export interface ToolCatalogEntry {
  name: string;
  title: string;
  description: string;
  domain: Domain;
  tags: string[];
  riskLevel: ToolRiskLevel;
  readOnly: boolean;
  requiresApproval: boolean;
  version: string;
  owner: string;
  allowedScopes: string[];
}

export interface ToolDescriptor extends ToolCatalogEntry {
  inputSchema: {
    type: "object";
    required: string[];
    properties: Record<string, { type: string; enum?: string[]; description?: string }>;
  };
  outputDescription: string;
}

export interface ResourceCatalogEntry {
  uri: string;
  title: string;
  description: string;
  domain: Domain;
  tags: string[];
  version: string;
  owner: string;
  allowedScopes: string[];
}

export interface ResourceDescriptor extends ResourceCatalogEntry {
  mimeType: "text/markdown" | "application/json";
}

export interface ToolInvocationRequest {
  toolName: string;
  arguments: Record<string, unknown>;
}

export interface ToolInvocationResponse {
  success: boolean;
  toolName: string;
  data?: Record<string, unknown>;
  error?: string;
}

export interface ResourceReadResponse {
  success: boolean;
  uri: string;
  content?: string;
  mimeType?: string;
  error?: string;
}

export interface ActorContext {
  actorId: string;
  scopes: string[];
}
