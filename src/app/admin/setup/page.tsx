export default function Setup() {
  return (
    <main className="mx-auto max-w-[720px] px-6 py-16">
      <h1 className="text-[24px] font-bold">Connect the admin panel</h1>
      <p className="mt-3">The website is running on its starter content. To let staff upload photos, notices and documents, connect a free Supabase project:</p>
      <ol className="mt-6 list-decimal space-y-3 pl-6">
        <li>Create a project at <a className="link" href="https://supabase.com" target="_blank" rel="noopener">supabase.com</a> (region: Mumbai).</li>
        <li>In <strong>SQL Editor</strong>, run the file <code>supabase/schema.sql</code>. Then add the first admin: <code>insert into admins (email) values (&apos;you@example.com&apos;);</code></li>
        <li>In <strong>Authentication → Users</strong>, add that user with a password. Under <strong>Authentication → Providers → Email</strong>, turn off “Allow new users to sign up”.</li>
        <li>Copy the project URL and anon key from <strong>Project settings → API</strong> into <code>.env.local</code> (see <code>.env.local.example</code>), and the same values into the hosting provider&apos;s environment variables.</li>
        <li>Optional: run <code>npm run seed</code> to copy the starter content into the database.</li>
      </ol>
    </main>
  );
}
