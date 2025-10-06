import './App.css'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Login from './pages/Login'
import Signup from './pages/Signup'
import MainLayout from './pages/MainLayout'
import Home from './components/Home'
import ProtectedRoute from './components/ProtectedRoute'
import { useEffect } from "react";
import useAuthStore from "./store/authStore";
import PublicRoute from './components/PublicRoute';
import Generated from './components/Generated'
import Chat from './components/Chat'
import React from 'react'
import ToastProvider from './components/ToastProvider'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Something went wrong' };
  }
  componentDidCatch(error, info) {
    // Could log to monitoring here
    // console.error(error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
          <div className="bg-white p-6 rounded-lg shadow w-full max-w-md text-center">
            <h2 className="text-xl font-semibold mb-2">Unexpected error</h2>
            <p className="text-red-600 mb-4">{this.state.message}</p>
            <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={() => window.location.reload()}>Reload</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const browserRouter = createBrowserRouter([
  {
    path: "/",
    element: <ProtectedRoute><MainLayout /></ProtectedRoute>,
    children: [
      {
        path: "/",
        element: <ProtectedRoute><Home /></ProtectedRoute>
      },
      {
        path: "/generated",
        element: <ProtectedRoute><Generated /></ProtectedRoute>
      },
      {
        path: "/chat",
        element: <ProtectedRoute><Chat /></ProtectedRoute>
      },
    ]
  },
  {
    path: "/login",
    element: <PublicRoute><Login /></PublicRoute>
  },
  {
    path: "/signup",
    element: <PublicRoute><Signup /></PublicRoute>
  }
])

function App() {

  const fetchUser = useAuthStore((s) => s.fetchUser);

  useEffect(() => {
    fetchUser(); // fetch user on app startup
  }, [fetchUser]);

  return (
    <ErrorBoundary>
      <ToastProvider>
        <RouterProvider router={browserRouter} />
      </ToastProvider>
    </ErrorBoundary>
  )
}

export default App
