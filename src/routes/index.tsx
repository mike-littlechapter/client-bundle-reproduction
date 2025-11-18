import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { notTypeServerFN } from '~/functions/notype';
import { TypeServerFN } from '~/functions/type';

export const Route = createFileRoute('/')({
  component: RouteComponent,
});

function RouteComponent() {
  const [typeRes, setTypeRes] = useState<string | null>(null);
  const [noTypeRes, setNoTypeRes] = useState<string | null>(null);

  const onClick = async () => {
    const typeRes = await TypeServerFN({ data: { foo: 'bar' } });
    console.log('typeRes', typeRes);
    const noTypeRes = await notTypeServerFN({ data: { foo: 'bar' } });
    console.log('noTypeRes', noTypeRes);
    setTypeRes(JSON.stringify(typeRes));
    setNoTypeRes(JSON.stringify(noTypeRes));
  };

  return <button onClick={onClick}>Will Call Server Code on Client</button>;
}
