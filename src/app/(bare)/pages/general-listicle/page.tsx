import { BuilderPage, builderMetadata } from "@/components/builder/BuilderPage";

const handle = "general-listicle";

export const metadata = builderMetadata(handle);

export default function Page() {
  return <BuilderPage handle={handle} />;
}
