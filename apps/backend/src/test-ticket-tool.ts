import { ticketTool } from './tools/starterTickets';

async function test() {
  console.log('Testing INTERN role...');
  const r1 = await ticketTool.execute({ role: 'intern' });
  console.log('Result:', JSON.stringify(r1, null, 2));

  console.log('Testing DEVELOPER role...');
  const r2 = await ticketTool.execute({ role: 'developer' });
  console.log('Result:', JSON.stringify(r2, null, 2));
}

test();
