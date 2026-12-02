import { serve } from "bun";
import index from "./index.html";
serve({ routes: { "/*": index }, development: true });