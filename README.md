# mcp-batch-exec

Batch execute MCP tool calls with dependency ordering + parallel fan-out.

```typescript
import { execute } from "mcp-batch-exec";
await execute({ calls: [
  { id:"a", tool:"search", args:{q:"x"} },
  { id:"b", tool:"fetch", args:{url:"y"}, dependsOn:["a"] }
] }, myToolFn);
```

MIT
