import { redirect } from 'next/navigation';

export default function MembershipPage() {
  // This automatically redirects the user to the Home Page 
  // and scrolls down to the section with id="membership"
  redirect('/#membership');
}
