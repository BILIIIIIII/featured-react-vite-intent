import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const Providers = ({ children }: React.PropsWithChildren) => {
  const queryQlient = new QueryClient();
  return (
    <QueryClientProvider client={queryQlient}>{children}</QueryClientProvider>
  );
};

export default Providers;
