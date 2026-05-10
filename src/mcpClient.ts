import { DeferredResourceDescriptorLoader, DeferredToolDescriptorLoader } from "./descriptorLoader.ts";
import { MCPRemoteServer } from "./mcpServer.ts";
import { ResourceSearchEngine, ToolSearchEngine } from "./toolSearch.ts";
import type { ActorContext, ResourceReadResponse, ToolInvocationResponse } from "./types.ts";
import { resourceCatalog, toolCatalog } from "./toolCatalog.ts";
import { requireAllowedScopes, validateResourceAccess, validateToolArguments } from "./validators.ts";

export class MCPClient {
  private readonly toolSearchEngine = new ToolSearchEngine(toolCatalog);
  private readonly resourceSearchEngine = new ResourceSearchEngine(resourceCatalog);
  private readonly toolDescriptorLoader = new DeferredToolDescriptorLoader();
  private readonly resourceDescriptorLoader = new DeferredResourceDescriptorLoader();
  private readonly server: MCPRemoteServer;
  private readonly actor: ActorContext;

  constructor(server: MCPRemoteServer, actor: ActorContext) {
    this.server = server;
    this.actor = actor;
  }

  searchTools(query: string) {
    return this.toolSearchEngine.search(query);
  }

  searchResources(query: string) {
    return this.resourceSearchEngine.search(query);
  }

  loadToolDescriptor(toolName: string) {
    const descriptor = this.toolDescriptorLoader.load(toolName);
    requireAllowedScopes(this.actor.scopes, descriptor.allowedScopes);
    return descriptor;
  }

  loadResourceDescriptor(uri: string) {
    const descriptor = this.resourceDescriptorLoader.load(uri);
    validateResourceAccess(descriptor, this.actor.scopes);
    return descriptor;
  }

  async invokeTool(toolName: string, args: Record<string, unknown>): Promise<ToolInvocationResponse> {
    const descriptor = this.loadToolDescriptor(toolName);
    validateToolArguments(descriptor, args);
    return this.server.invoke({ toolName, arguments: args });
  }

  async readResource(uri: string): Promise<ResourceReadResponse> {
    this.loadResourceDescriptor(uri);
    return this.server.readResource(uri);
  }
}
