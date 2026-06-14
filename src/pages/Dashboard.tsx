import React from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  Divider,
} from '@mui/material';
import { useAuth } from '../hooks/useAuth';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <Container maxWidth="md" sx={{ paddingY: 4 }}>
      <Paper elevation={3} sx={{ padding: 4 }}>
        <Typography component="h1" variant="h4" sx={{ marginBottom: 2 }}>
          Welcome, {user?.name}!
        </Typography>
        <Typography variant="body1" color="textSecondary" sx={{ marginBottom: 4 }}>
          You are successfully authenticated.
        </Typography>

        <Divider sx={{ marginY: 3 }} />

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <Card>
              <CardContent>
                <Typography color="textSecondary" gutterBottom>
                  User ID
                </Typography>
                <Typography variant="h6">{user?.id}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Card>
              <CardContent>
                <Typography color="textSecondary" gutterBottom>
                  Email Address
                </Typography>
                <Typography variant="h6">{user?.email}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography color="textSecondary" gutterBottom>
                  Full Name
                </Typography>
                <Typography variant="h6">{user?.name}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Card sx={{ backgroundColor: '#f5f5f5' }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  User Information
                </Typography>
                <Box component="pre" sx={{ overflow: 'auto' }}>
                  <Typography component="span" variant="body2" sx={{ fontFamily: 'monospace' }}>
                    {JSON.stringify(user, null, 2)}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Box sx={{ marginTop: 4, padding: 2, backgroundColor: '#e3f2fd', borderRadius: 1 }}>
          <Typography variant="body2" color="primary">
            ✓ You are successfully logged in and can access this dashboard.
          </Typography>
          <Typography variant="body2" color="primary" sx={{ marginTop: 1 }}>
            Use the menu to log out or navigate to other pages.
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default Dashboard;
