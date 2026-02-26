import ConnectionTest from "../components/ConnectionTest";

function Home() {
  return (
    <div>
      <h1>Welcome to the Creator Platform</h1>

      <p>
        Discover, create, and share content with a community of creators.
        This platform is designed to help users publish ideas, connect with others,
        and manage their creative work.
      </p>

      <h3>What you can do:</h3>
      <ul>
        <li>Create and share content</li>
        <li>Connect with other creators</li>
        <li>Manage your posts from the dashboard</li>
      </ul>

      <hr />

      <h3>Backend Connection Test</h3>
      <ConnectionTest />
    </div>
  );
}

export default Home;