import StoreLayout from "./(store)/layout";
import StoreNotFound from "./(store)/not-found";

/** Static export: 404.html is built from the root not-found, so wrap the theme 404 in the store chrome. */
export default function NotFound() {
  return (
    <StoreLayout>
      <StoreNotFound />
    </StoreLayout>
  );
}
