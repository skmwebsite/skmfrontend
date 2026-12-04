import { z } from "zod";

// Zod probes `new Function` at runtime, which a CSP without 'unsafe-eval' blocks.
z.config({ jitless: true });

export { z };
