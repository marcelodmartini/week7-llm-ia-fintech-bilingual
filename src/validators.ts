import type { ResourceDescriptor, ToolDescriptor } from "./types.ts";

export function requireAllowedScopes(actorScopes: string[], requiredScopes: string[]): void {
  const allowed = requiredScopes.some((scope) => actorScopes.includes(scope));
  if (!allowed) {
    throw new Error(`Scope insuficiente. Se requiere uno de: ${requiredScopes.join(", ")}`);
  }
}

export function validateToolArguments(
  descriptor: ToolDescriptor,
  args: Record<string, unknown>
): void {
  const required = descriptor.inputSchema.required;

  for (const field of required) {
    if (!(field in args)) {
      throw new Error(`Falta campo requerido: ${field}`);
    }
  }

  for (const [key, schema] of Object.entries(descriptor.inputSchema.properties)) {
    const value = args[key];
    if (value === undefined) continue;

    if (schema.type === "string" && typeof value !== "string") {
      throw new Error(`Campo ${key} debe ser string`);
    }

    if (schema.enum && typeof value === "string" && !schema.enum.includes(value)) {
      throw new Error(`Campo ${key} debe ser uno de: ${schema.enum.join(", ")}`);
    }
  }
}

export function validateResourceAccess(
  descriptor: ResourceDescriptor,
  actorScopes: string[]
): void {
  requireAllowedScopes(actorScopes, descriptor.allowedScopes);
}
