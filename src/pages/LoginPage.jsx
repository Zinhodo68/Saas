import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useGoogleLogin } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

const LoginPage = () => {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const login = useGoogleLogin({
    onSuccess: (codeResponse) => {
      fetch('https://www.googleapis.com/userinfo/v2/me', {
        headers: {
          Authorization: `Bearer ${codeResponse.access_token}`,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          setUser(data);
          navigate('/');
        })
        .catch((error) => console.error('Erreur lors de la récupération des infos:', error));
    },
    onError: (error) => console.error('Erreur de login:', error),
  });

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: 'background.default',
      }}
    >
      <Typography variant="h4" gutterBottom>
        Bienvenue sur INVEST
      </Typography>
      <Typography variant="body1" paragraph>
        Connectez-vous avec votre compte Google pour accéder à l'application.
      </Typography>
      <Button variant="contained" color="primary" onClick={() => login()}>
        Connexion avec Google
      </Button>
    </Box>
  );
};

export default LoginPage;