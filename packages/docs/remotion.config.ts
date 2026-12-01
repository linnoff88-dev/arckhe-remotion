import { Config } from "@arckhe-remotion/cli/config";
import path from "path";

Config.setPublicDir(path.join(process.cwd(), "static"));
