// src/App.tsx
import React, { Suspense } from "react";

// Dynamically import RemoteApp exposed from the remote app
const RemoteApp = React.lazy(() => import("remote/RemoteApp"));

const App = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold text-green-700 mb-4">Host App</h1>
      <Suspense fallback={<div>Loading remote app...</div>}>
        <RemoteApp />
      </Suspense>
    </div>
  );
};

export default App;
