import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginRequest, registerRequest, selectIsLoading, selectError, selectIsAuthenticated } from '../index';
import { LoginViewComponent } from './LoginViewComponent';

export const LoginComponent: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectError);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  const [activeTab, setActiveTab] = useState(0);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [role, setRole] = useState('Developer');
  const [confirmPassword, setConfirmPassword] = useState('');

  React.useEffect(() => {
  console.log('isAuthenticated changed:', isAuthenticated);
  if (isAuthenticated) {
    navigate('/home');
  }
}, [isAuthenticated, navigate]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      dispatch(loginRequest(email, password));
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !email || !password) return;
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    dispatch(registerRequest(username, email, password, role));
  };

  const handleTabChange = (tab: number) => {
    setActiveTab(tab);
    setEmail('');
    setPassword('');
    setUsername('');
    setConfirmPassword('');
    setRole('Developer');
  };

  return (
    <LoginViewComponent
      activeTab={activeTab}
      email={email}
      password={password}
      username={username}
      role={role}
      confirmPassword={confirmPassword}
      isLoading={isLoading}
      error={error}
      onTabChange={handleTabChange}
      onEmailChange={setEmail}
      onPasswordChange={setPassword}
      onUsernameChange={setUsername}
      onRoleChange={setRole}
      onConfirmPasswordChange={setConfirmPassword}
      onLoginSubmit={handleLoginSubmit}
      onRegisterSubmit={handleRegisterSubmit}
    />
  );
};