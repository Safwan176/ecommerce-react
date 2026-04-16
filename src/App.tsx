import { BrowserRouter } from 'react-router-dom';
import './App.css'
import AppRoutes from './routing/AppRoute';
import { AuthProvider } from './context/AuthContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

function App() {
  const queryClient = new QueryClient();

  return (
    <>
    <BrowserRouter>
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <AppRoutes />
      </QueryClientProvider>
     </AuthProvider>
    </BrowserRouter>
    </>
  )
}

export default App
