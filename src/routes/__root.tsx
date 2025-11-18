/// <reference types="vite/client" />
import { Outlet, createRootRouteWithContext } from '@tanstack/react-router';
import { HeadContent, Scripts } from '@tanstack/react-router';

import { QueryClient } from '@tanstack/react-query';
import { ReactNode } from 'react';

export type RootContext = {
  queryClient: QueryClient;
  authSession: any | null;
  countryCodeFromHeaders: string | null;
};

export const Route = createRootRouteWithContext<RootContext>()({
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

/**
 * RootDocument component is responsible for rendering the main structure of the application.
 * It includes the HTML, Head, and Body tags, and provides navigation links and user authentication status.
 */
function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
