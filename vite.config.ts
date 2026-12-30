import { defineConfig, loadEnv } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";
import publicConfig from "./config/supabase-public.json";
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "NEXT_PUBLIC_");
  const define = Object.fromEntries(
    (Object.keys(publicConfig) as Array<keyof typeof publicConfig>).map(name => [
      "process.env." + name, JSON.stringify(process.env[name] || env[name] || publicConfig[name])
    ])
  );
  return {
    define,
    plugins: [
      vinext(),
      cloudflare({ viteEnvironment: {name:"rsc",childEnvironments:["ssr"]}, inspectorPort:false }),
    ],
  };
});
