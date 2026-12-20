import { BuilderPage, builderMetadata } from "@/components/builder/BuilderPage";

const handle = "listicle-v3";

export const metadata = builderMetadata(handle);

export default function Page() {
  return <BuilderPage handle={handle} />;
}
