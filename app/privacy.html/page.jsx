import PageComponent from '../../src/views/legal/Staff_App_Privacy_Policy';

// Privacy policy for the Multigym Staff Android app (com.multigym.staff).
// Served at /privacy.html for the Play Store listing; intentionally not linked in the footer.
export const metadata = {
  title: "Privacy Policy – Multigym Staff App",
  description: "Privacy policy for the Multigym Staff employee app: what information it handles, why, who can see it, and your choices.",
  alternates: {
    canonical: "/privacy.html",
  },
};

export default function Page() {
  return <PageComponent />;
}
