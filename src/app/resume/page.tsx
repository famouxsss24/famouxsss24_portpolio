import { redirect } from 'next/navigation';

export default function ResumePage() {
    // A personal resume has not been supplied yet. Keep legacy links safe and
    // route visitors to the verified education and experience page instead.
    redirect('/experience');
}
