import { BuilderPage, builderMetadata } from "@/components/builder/BuilderPage";

const handle = "listicle-v5";

export const metadata = builderMetadata(handle);

export default function Page() {
  return <BuilderPage handle={handle} />;
}
