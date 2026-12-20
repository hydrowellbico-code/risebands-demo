import { BuilderPage, builderMetadata } from "@/components/builder/BuilderPage";

const handle = "listicle-v1";

export const metadata = builderMetadata(handle);

export default function Page() {
  return <BuilderPage handle={handle} />;
}
