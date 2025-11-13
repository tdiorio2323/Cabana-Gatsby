import React from 'react';

const TermsPage: React.FC = () => {
  return (
    <section className="min-h-screen py-20 sm:py-32 px-4 bg-[#0A0A0A]">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-8">
          Terms & Conditions
        </h1>
        <div className="prose prose-invert max-w-none space-y-6 text-neutral-300">
          <section>
            <h2 className="text-3xl font-bold text-white mb-4">1. Membership Terms</h2>
            <p>
              By joining Cabana, you agree to abide by our membership guidelines and community standards.
              Membership is subject to approval and may be revoked at any time for violations of these terms.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-white mb-4">2. Code of Conduct</h2>
            <p>
              All members are expected to treat staff and fellow members with respect. Cabana reserves
              the right to refuse service or terminate membership for inappropriate behavior.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-white mb-4">3. Privacy Policy</h2>
            <p>
              Your personal information is protected and will never be shared with third parties without
              your explicit consent. We collect only the information necessary to provide you with the
              best possible experience.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-white mb-4">4. Cancellation Policy</h2>
            <p>
              Memberships may be cancelled with 30 days notice. Refunds are provided on a prorated basis
              for annual memberships.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-white mb-4">5. Changes to Terms</h2>
            <p>
              Cabana reserves the right to modify these terms at any time. Members will be notified of
              significant changes via email.
            </p>
          </section>

          <p className="text-sm text-neutral-500 mt-12">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </div>
    </section>
  );
};

export default TermsPage;
