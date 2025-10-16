"use client";

import { useHttpClient } from "@bloombudget/api-client/providers/http-client";
import { AuthService } from "@bloombudget/api-client/services/auth-service";
import { createContext, useContext, useMemo } from "react";

type Services = {
  auth: AuthService;
};

const ServicesContext = createContext<Services | null>(null);

export function ServicesProvider({
  children,
}: React.PropsWithChildren): React.ReactNode {
  const httpClient = useHttpClient();

  // * NOTE: If this becomes a repetitive task,
  // * we can create a helper function to automatically import all services from `services` directory
  // * and then use that helper function to create the services object
  const services = useMemo(
    () => ({
      auth: new AuthService(httpClient),
    }),
    [httpClient]
  );

  return (
    <ServicesContext.Provider value={services}>
      {children}
    </ServicesContext.Provider>
  );
}

function useServices<T extends keyof Services>(serviceName: T): Services[T] {
  const context = useContext(ServicesContext);

  if (!context) {
    throw new Error("'useServices' must be used within a ServicesProvider");
  }

  return context[serviceName];
}

export const useAuthService = () => useServices("auth");
