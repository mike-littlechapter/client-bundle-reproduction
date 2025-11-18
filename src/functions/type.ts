import { createServerFn, createServerOnlyFn } from '@tanstack/react-start';
import { getRequest } from '@tanstack/react-start/server';
import z from 'zod';

const serverFunctionSchema = z.object({
  foo: z.string(),
});

const getRequestSrver = createServerOnlyFn(() => {
  return getRequest();
});

export const TypeServerFN = createServerFn({
  method: 'POST',
})
  .inputValidator(serverFunctionSchema)
  .handler<Promise<{ origin: string | null }>>(async ({ data }) => {
    const { foo } = data;
    const req = getRequestSrver();
    const origin = req.headers.get('origin');
    console.log('logging here to search in output TYPE');
    console.log(' SUPER SECRET SERVER STUFF: password is 12345');
    return { origin: origin };
  });
