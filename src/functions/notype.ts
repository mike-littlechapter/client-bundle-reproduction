import { createServerFn, createServerOnlyFn } from '@tanstack/react-start';
import { getRequest } from '@tanstack/react-start/server';
import z from 'zod';

const serverFunctionSchema = z.object({
  foo: z.string(),
});

const getRequestSrver = createServerOnlyFn(() => {
  return getRequest();
});

export const notTypeServerFN = createServerFn({
  method: 'POST',
})
  .inputValidator(serverFunctionSchema)
  .handler(async ({ data }) => {
    const { foo } = data;
    const req = getRequestSrver();
    const origin = req.headers.get('origin');
    console.log('logging here to search in output NO TYPE');
    return { origin: origin };
  });
