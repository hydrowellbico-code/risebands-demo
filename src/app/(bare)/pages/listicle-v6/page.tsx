import { BuilderPage, builderMetadata } from "@/components/builder/BuilderPage";

const handle = "listicle-v6";

export const metadata = builderMetadata(handle);

export default function Page() {
  return <BuilderPage handle={handle} />;
}
