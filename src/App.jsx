// src/App.jsx
import React from 'react';
import { Authenticator } from '@aws-amplify/ui-react';
import Amplify from 'aws-amplify';
import awsExports from './aws-exports'; // make sure this file exists
import '@aws-amplify/ui-react/styles.css';

Amplify.configure(awsExports);

function App() {
  return (
    <div style={{ maxWidth: 400, margin: 'auto', marginTop: 100 }}>
      <Authenticator>
        {({ signOut, user }) => (
          <main>
            <h1>Hello, {user?.username}</h1>
            <button onClick={signOut}>Sign Out</button>
          </main>
        )}
      </Authenticator>
    </div>
  );
}

export default App;

