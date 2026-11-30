import HomePlanner from '@/components/home-planner';
import { requireOwner } from '@/lib/auth';

export default async function Page(){
  await requireOwner();
  return <HomePlanner/>;
}
